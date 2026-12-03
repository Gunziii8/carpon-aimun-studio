import { useState } from "react";
import type { FormEvent } from "react";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { EVIDENCE_LABEL, PILLARS, STAGES } from "../lib/types";
import type { Idea } from "../lib/types";

interface Props {
  onCreated: (projectId: string) => Promise<void> | void;
}

async function errorMessage(err: unknown): Promise<string> {
  if (err instanceof FunctionsHttpError) {
    try {
      const body = await err.context.json();
      if (body?.message) return String(body.message);
    } catch {
      // abaikan: pakai pesan umum di bawah
    }
    return "Fungsi AI mengembalikan galat.";
  }
  return err instanceof Error ? err.message : "Gagal menghubungi fungsi AI.";
}

function composeBrief(i: Idea): string {
  const lines = [
    i.premise,
    i.hook && `Hook: ${i.hook}`,
    i.central_question && `Pertanyaan utama: ${i.central_question}`,
    i.takeaway && `Yang dibawa pulang: ${i.takeaway}`,
    i.comedy_angle && `Komedi: ${i.comedy_angle}`,
    i.aimun_role && `Peran AIMUN: ${i.aimun_role}`,
    `Status bukti: ${EVIDENCE_LABEL[i.evidence_label] ?? i.evidence_label}${
      i.research_needed ? " (perlu riset sebelum naskah)" : ""
    }`,
    i.research_questions.length > 0 && `Pertanyaan riset: ${i.research_questions.join("; ")}`,
    i.duration_range && `Durasi saran: ${i.duration_range}`,
    i.risk_note && `Catatan risiko: ${i.risk_note}`,
    "Sumber: ide dari AI, belum diverifikasi.",
  ];
  return lines.filter(Boolean).join("\n");
}

export default function CreateContent({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [brief, setBrief] = useState("");
  const [pillar, setPillar] = useState(PILLARS[0].value);
  const [minutes, setMinutes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [hint, setHint] = useState("");
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);

  async function generateIdeas() {
    setAiBusy(true);
    setAiError(null);
    setPicked(null);
    try {
      const { data, error: fnErr } = await supabase.functions.invoke("generate-ideas", {
        body: { pillar, hint: hint.trim(), count: 3 },
      });
      if (fnErr) {
        setAiError(await errorMessage(fnErr));
        return;
      }
      const list = (data?.ideas ?? []) as Idea[];
      if (list.length === 0) {
        setAiError("AI tidak mengembalikan ide. Coba lagi.");
        return;
      }
      setIdeas(list);
      setRemaining(typeof data?.remaining_today === "number" ? data.remaining_today : null);
    } finally {
      setAiBusy(false);
    }
  }

  function chooseIdea(i: Idea, index: number) {
    setTitle(i.title);
    setBrief(composeBrief(i));
    setPicked(index);
  }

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
      setIdeas([]);
      setPicked(null);
      await onCreated(project.id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2>Buat konten</h2>

      <div className="card">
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

        <h3>Ide otomatis dengan AI</h3>
        <p className="muted small">
          AI menganalisis kategori ini dan menyarankan 3 ide. Setiap permintaan memakai kuota Gemini
          Anda. Ide belum diverifikasi, jadi Anda yang memilih dan menyetujui.
        </p>
        <label>
          Arahan topik (opsional)
          <input
            value={hint}
            onChange={(e) => setHint(e.target.value)}
            maxLength={300}
            placeholder="mis. kebiasaan tidur, rumah tua, mitos hutan"
          />
        </label>
        <button className="primary" disabled={aiBusy} onClick={generateIdeas}>
          {aiBusy ? "Menganalisis…" : ideas.length > 0 ? "Buat ide baru" : "Buat 3 ide dengan AI"}
        </button>
        {aiError && <div className="note error">{aiError}</div>}
        {remaining !== null && (
          <p className="muted small">Sisa permintaan AI hari ini: {remaining}</p>
        )}

        {ideas.map((i, idx) => (
          <div key={idx} className={picked === idx ? "card nested selected" : "card nested"}>
            <strong>{i.title}</strong>
            <div className="badges">
              <span className="badge">{EVIDENCE_LABEL[i.evidence_label] ?? i.evidence_label}</span>
              {i.research_needed && <span className="badge">Perlu riset</span>}
              {i.duration_range && <span className="badge">{i.duration_range}</span>}
            </div>
            <span>{i.premise}</span>
            {i.hook && <span className="muted small">Hook: {i.hook}</span>}
            <button onClick={() => chooseIdea(i, idx)}>
              {picked === idx ? "Dipakai ✓" : "Pakai ide ini"}
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="card">
        <label>
          Judul / topik
          <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={160} />
        </label>
        <label>
          Ide singkat
          <textarea
            rows={6}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Tulis sendiri, atau pilih ide dari AI di atas lalu ubah sesuai selera."
          />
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
