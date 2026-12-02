export type StageKey =
  | "research"
  | "script"
  | "storyboard"
  | "visual"
  | "voice"
  | "animation"
  | "editing"
  | "render";

export const STAGES: { key: StageKey; label: string; checkpoint?: string }[] = [
  { key: "research", label: "Riset" },
  { key: "script", label: "Naskah", checkpoint: "Checkpoint 1 · Riset & Naskah" },
  { key: "storyboard", label: "Storyboard" },
  { key: "visual", label: "Visual", checkpoint: "Checkpoint 2 · Storyboard & Visual" },
  { key: "voice", label: "Suara" },
  { key: "animation", label: "Animasi", checkpoint: "Checkpoint 3 · Suara & Animasi" },
  { key: "editing", label: "Editing" },
  { key: "render", label: "Render", checkpoint: "Checkpoint 4 · Video Final" },
];

export const PILLARS: { value: string; label: string }[] = [
  { value: "horror_science", label: "Horror Science" },
  { value: "dark_history", label: "Dark History" },
  { value: "creature_mystery", label: "Creature Mystery" },
  { value: "human_mystery", label: "Human Mystery" },
  { value: "legend_myth", label: "Legend & Myth" },
];

export const STATUS_LABEL: Record<string, string> = {
  not_started: "Belum mulai",
  queued: "Antre",
  running: "Berjalan",
  needs_review: "Perlu ditinjau",
  approved: "Disetujui",
  revision_requested: "Perlu revisi",
  blocked: "Terblokir",
  failed: "Gagal",
  completed: "Selesai",
  stale: "Usang",
  cancelled: "Dibatalkan",
  draft: "Draf",
  active: "Aktif",
  on_hold: "Ditunda",
  archived: "Arsip",
};

export interface Project {
  id: string;
  title: string;
  brief: string;
  status: string;
  content_pillar: string | null;
  created_at: string;
}

export interface Stage {
  id: string;
  project_id: string;
  stage_key: StageKey;
  status: string;
  current_artifact_id: string | null;
}

export interface Artifact {
  id: string;
  project_id: string;
  stage_key: StageKey;
  version: number;
  status: string;
  content_text: string | null;
  created_at: string;
}
