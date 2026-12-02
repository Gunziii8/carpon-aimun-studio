import { useState } from "react";
import type { FormEvent } from "react";
import { supabase } from "../lib/supabase";
import { PILLARS, STAGES } from "../lib/types";

interface Props {
  onCreated: (projectId: string) => Promise<void> | void;
}

export default function CreateContent({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [brief, setBrief] = useState("");
  const [pillar, setPillar] = useState(PILLARS[0].value);
  const [minutes, setMinutes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const runtime = minutes.trim() === "" ? null : Math.round(Number(minutes) * 60);
      if (runtime !== null && (!Number.isFinite(runtime) || runtime <= 0)) {
        setError("Durasi harus berupa angka lebih dari 0 (menit).");
        return;
      }

      const { data: project, error: pErr } = await supabase
        .from("projects")
        .insert({
          title: title.trim(),
          brief: brief.trim(),
          content_pillar: pillar,
          target_runtime_seconds: runtime,
          status: "active",
        })
        .select("id")
        .single();
      if (pErr || !project) {
        setError(pErr?.message ?? "Gagal membuat project.");
        return;
      }

      const { error: sErr } = await supabase
        .from("project_stages")
        .insert(STAGES.map((s) => ({ project_id: project.id, stage_key: s.key })));
      if (sErr) {
        // Jangan tinggalkan project tanpa tahap produksi.
        await supabase.from("projects").delete().eq("id", project.id);
        setError(`Gagal membuat tahap produksi: ${sErr.message}`);
        return;
      }

      setTitle("");
      setBrief("");
      setMinutes("");
      await onCreated(project.id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2>Buat konten</h2>
      <form onSubmit={submit} className="card">
        <label>
          Judul / topik
          <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={160} />
        </label>
        <label>
          Ide singkat
          <textarea
            rows={4}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Apa yang ingin dibahas? Fakta, mitos, atau legenda?"
          />
        </label>
        <label>
          Kategori
          <select value={pillar} onChange={(e) => setPillar(e.target.value)}>
            {PILLARS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Target durasi (menit, opsional)
          <input
            inputMode="decimal"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            placeholder="mis. 8"
          />
        </label>
        {error && <div className="note error">{error}</div>}
        <button className="primary" disabled={busy || title.trim() === ""}>
          {busy ? "Membuat…" : "Buat & buka di Studio"}
        </button>
      </form>
    </section>
  );
}
