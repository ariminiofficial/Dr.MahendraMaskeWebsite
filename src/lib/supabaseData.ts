import type { Session } from '@supabase/supabase-js';
import type { SiteConfigData } from '../context/SiteDataContext';
import { supabase, isSupabaseConfigured } from './supabase';

export const CLINIC_MEDIA_BUCKET = 'clinic-media';
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_MEDIA_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
  'text/plain',
]);

export type AppointmentStatus = 'new' | 'confirmed' | 'completed' | 'cancelled';

export interface AppointmentRecord {
  id: string;
  patient_name: string;
  phone: string;
  service: string;
  preferred_date: string | null;
  time_slot: string | null;
  notes: string | null;
  status: AppointmentStatus;
  created_at: string;
}

export interface MediaFileRecord {
  id: string;
  title: string;
  file_path: string;
  public_url: string;
  mime_type: string;
  size_bytes: number;
  category: 'image' | 'document';
  created_at: string;
}

export function isSupabaseAdmin(session: Session | null | undefined): boolean {
  return session?.user?.app_metadata?.role === 'admin';
}

export async function fetchSiteConfigFromSupabase(): Promise<Partial<SiteConfigData> | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('site_config')
      .select('data')
      .eq('id', 'default')
      .maybeSingle();

    if (error || !data?.data || typeof data.data !== 'object') return null;
    const obj = data.data as Partial<SiteConfigData>;
    return Object.keys(obj).length > 0 ? obj : null;
  } catch {
    return null;
  }
}

export async function saveSiteConfigToSupabase(
  siteData: SiteConfigData
): Promise<{ updatedAt: string; liveUrl: string }> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { data, error } = await supabase
    .from('site_config')
    .upsert({ id: 'default', data: siteData }, { onConflict: 'id' })
    .select('updated_at')
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to publish site configuration.');
  }

  return {
    updatedAt: data?.updated_at || new Date().toISOString(),
    liveUrl: window.location.origin + import.meta.env.BASE_URL,
  };
}

export async function submitAppointmentToSupabase(input: {
  patient_name: string;
  phone: string;
  service: string;
  preferred_date?: string;
  time_slot?: string;
  notes?: string;
}): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  const { error } = await supabase.from('appointments').insert({
    patient_name: input.patient_name.trim().slice(0, 120),
    phone: input.phone.trim().slice(0, 30),
    service: input.service.trim().slice(0, 160),
    preferred_date: input.preferred_date?.trim().slice(0, 40) || null,
    time_slot: input.time_slot?.trim().slice(0, 80) || null,
    notes: input.notes?.trim().slice(0, 1000) || null,
    status: 'new',
  });
  return !error;
}

export async function fetchAppointmentsFromSupabase(): Promise<AppointmentRecord[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    throw new Error(error.message || 'Failed to load appointments.');
  }
  return (data || []) as AppointmentRecord[];
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus
): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
  if (error) throw new Error(error.message || 'Failed to update appointment status.');
}

export async function deleteAppointment(id: string): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('appointments').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete appointment.');
}

function sanitizeFileName(name: string): string {
  const dot = name.lastIndexOf('.');
  const base = (dot >= 0 ? name.slice(0, dot) : name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  const ext = (dot >= 0 ? name.slice(dot + 1) : '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 10);
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  return `${base || 'file'}-${unique}${ext ? `.${ext}` : ''}`;
}

export async function uploadClinicFile(
  file: File,
  options?: { folder?: 'doctor' | 'gallery' | 'articles' | 'files'; title?: string }
): Promise<{ publicUrl: string; filePath: string; record: MediaFileRecord | null }> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  if (!ALLOWED_MEDIA_MIME_TYPES.has(file.type)) {
    throw new Error('Unsupported file type. Allowed: JPG, PNG, WebP, GIF, PDF, TXT.');
  }
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('File must be between 1 byte and 10 MB.');
  }

  const folder = options?.folder || (file.type.startsWith('image/') ? 'gallery' : 'files');
  const filePath = `${folder}/${sanitizeFileName(file.name)}`;
  const category: 'image' | 'document' = file.type.startsWith('image/') ? 'image' : 'document';

  const { error: uploadError } = await supabase.storage
    .from(CLINIC_MEDIA_BUCKET)
    .upload(filePath, file, {
      contentType: file.type,
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'Upload to Supabase Storage failed.');
  }

  const { data: urlData } = supabase.storage.from(CLINIC_MEDIA_BUCKET).getPublicUrl(filePath);
  const publicUrl = urlData.publicUrl;

  const { data: row, error: metaError } = await supabase
    .from('media_files')
    .insert({
      title: (options?.title || file.name).trim().slice(0, 160),
      file_path: filePath,
      public_url: publicUrl,
      mime_type: file.type,
      size_bytes: file.size,
      category,
    })
    .select('*')
    .single();

  if (metaError) {
    console.warn('File uploaded, but metadata index insert failed:', metaError.message);
  }

  return {
    publicUrl,
    filePath,
    record: (row as MediaFileRecord) || null,
  };
}

export async function fetchMediaFilesFromSupabase(): Promise<MediaFileRecord[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('media_files')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    throw new Error(error.message || 'Failed to load uploaded files.');
  }
  return (data || []) as MediaFileRecord[];
}

export async function deleteClinicFile(record: MediaFileRecord): Promise<void> {
  if (!supabase) return;
  const { error: storageError } = await supabase.storage
    .from(CLINIC_MEDIA_BUCKET)
    .remove([record.file_path]);
  if (storageError) {
    throw new Error(storageError.message || 'Failed to delete file from storage.');
  }
  const { error: dbError } = await supabase.from('media_files').delete().eq('id', record.id);
  if (dbError) {
    throw new Error(dbError.message || 'Failed to delete file record.');
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
