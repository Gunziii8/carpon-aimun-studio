import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const supabaseConfigured = Boolean(url && key);

// Jika env belum diisi, klien tetap dibuat dengan nilai kosong agar aplikasi
// bisa menampilkan pesan konfigurasi, bukan layar putih.
export const supabase = createClient(url ?? "https://invalid.local", key ?? "missing-key");
