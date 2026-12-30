import { requireSupabase } from './supabase';
import type { MediaItem, MediaRole } from '../types';

export const MEDIA_BUCKET = 'client-media';
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return `${file.name}: type non autorisé (${file.type || 'inconnu'}).`;
  if (file.size > MAX_IMAGE_BYTES) return `${file.name}: dépasse 5 Mo.`;
  return null;
}

export function mediaPublicUrl(path: string): string {
  return requireSupabase().storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

function safeName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function uploadMedia(slug: string, file: File, role: MediaRole, order: number): Promise<MediaItem> {
  const error = validateImageFile(file);
  if (error) throw new Error(error);
  const path = `${slug}/${role}-${Date.now()}-${safeName(file.name)}`;
  const { error: uploadError } = await requireSupabase()
    .storage.from(MEDIA_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });
  if (uploadError) throw new Error(uploadError.message);
  return { id: crypto.randomUUID(), path, role, alt: { fr: '', ar: '' }, order };
}

export async function deleteMedia(path: string): Promise<void> {
  const { error } = await requireSupabase().storage.from(MEDIA_BUCKET).remove([path]);
  if (error) throw new Error(error.message);
}
