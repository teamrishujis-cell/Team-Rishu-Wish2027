import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { OperationType, auth, db, handleFirestoreError } from './firebase';

export const GROUP_ROLES = [
  'Teacher',
  'Parent',
  'Student',
  'Friend',
  'Well-Wisher',
] as const;

export type GroupRole = (typeof GROUP_ROLES)[number];

export interface MemoryNote {
  id: string;
  authorId: string;
  authorName: string;
  role: GroupRole;
  note: string;
  mood?: string;
  photoCaption?: string;
  photoName?: string;
  visibility: 'group';
  createdAtMs: number;
  isLocalOnly?: boolean;
}

const LOCAL_PHOTOS_KEY = 'swarnim_2027_memory_photos_v1';
const LOCAL_NOTES_KEY = 'swarnim_2027_local_memories_v1';

// Safe client-side photo compression (keeps uploads crisp & lightweight inside localStorage)
export function compressImageToDataUrl(file: File, maxDim = 760): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select an image file (JPG, PNG, or WebP).'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Unable to process image.'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function loadLocalPhotos(): Record<string, string> {
  try {
    const raw = localStorage.getItem(LOCAL_PHOTOS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalPhoto(memoryId: string, dataUrl: string): boolean {
  try {
    const existing = loadLocalPhotos();
    const updated: Record<string, string> = { ...existing, [memoryId]: dataUrl };
    // Keep at most 12 photos so browser storage stays healthy
    const keys = Object.keys(updated);
    if (keys.length > 12) {
      delete updated[keys[0]];
    }
    localStorage.setItem(LOCAL_PHOTOS_KEY, JSON.stringify(updated));
    return true;
  } catch {
    return false;
  }
}

export function removeLocalPhoto(memoryId: string): void {
  try {
    const existing = loadLocalPhotos();
    delete existing[memoryId];
    localStorage.setItem(LOCAL_PHOTOS_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }
}

export function loadLocalDraftMemories(): MemoryNote[] {
  try {
    const raw = localStorage.getItem(LOCAL_NOTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalDraftMemory(entry: MemoryNote): MemoryNote[] {
  const existing = loadLocalDraftMemories();
  const next = [entry, ...existing].slice(0, 20);
  try {
    localStorage.setItem(LOCAL_NOTES_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
  return next;
}

export function removeLocalDraftMemory(id: string): MemoryNote[] {
  const next = loadLocalDraftMemories().filter((m) => m.id !== id);
  try {
    localStorage.setItem(LOCAL_NOTES_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  removeLocalPhoto(id);
  return next;
}

export function makeSafeMemoryId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `mem-${Date.now()}-${rand}`;
}

export function subscribeGroupMemories(
  onUpdate: (items: MemoryNote[]) => void,
  onError: (err: unknown) => void
): () => void {
  const path = 'memories';
  const q = query(
    collection(db, path),
    where('visibility', '==', 'group'),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: MemoryNote[] = snap.docs.map((d) => {
        const data = d.data();
        const created = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: d.id,
          authorId: String(data.authorId || ''),
          authorName: String(data.authorName || 'Guest'),
          role: GROUP_ROLES.includes(data.role) ? data.role : 'Well-Wisher',
          note: String(data.note || ''),
          mood: data.mood ? String(data.mood) : undefined,
          photoCaption: data.photoCaption ? String(data.photoCaption) : undefined,
          photoName: data.photoName ? String(data.photoName) : undefined,
          visibility: 'group',
          createdAtMs: created,
        };
      });
      items.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onUpdate(items);
    },
    (error) => {
      onError(error);
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Already logged cleanly via handleFirestoreError
      }
    }
  );
}

export interface CreateMemoryInput {
  id: string;
  authorName: string;
  role: GroupRole;
  note: string;
  mood?: string;
  photoCaption?: string;
  photoName?: string;
}

export async function createSharedMemory(input: CreateMemoryInput): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in with Google to share your note on the live group wall.');
  }
  const path = `memories/${input.id}`;
  const payload: Record<string, unknown> = {
    authorId: user.uid,
    authorName: input.authorName.trim().slice(0, 60) || 'Friend',
    role: input.role,
    note: input.note.trim().slice(0, 500),
    visibility: 'group',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (input.mood && input.mood.trim()) {
    payload.mood = input.mood.trim().slice(0, 48);
  }
  if (input.photoCaption && input.photoCaption.trim()) {
    payload.photoCaption = input.photoCaption.trim().slice(0, 120);
  }
  if (input.photoName && input.photoName.trim()) {
    payload.photoName = input.photoName.trim().slice(0, 120);
  }
  try {
    await setDoc(doc(db, 'memories', input.id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteSharedMemory(memoryId: string): Promise<void> {
  const path = `memories/${memoryId}`;
  try {
    await deleteDoc(doc(db, 'memories', memoryId));
    removeLocalPhoto(memoryId);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
