import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { Artifact, Project, Stage, StageKey } from "../lib/types";
import { STAGES, STATUS_LABEL } from "../lib/types";

interface Props {
  projects: Project[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function Studio({ projects, selectedId, onSelect }: Props) {
  const project = projects.find((p) => p.id === selectedId) ?? null;
  const [stages, setStages] = useState<Stage[]>([]);
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [active, setActive] = useState<StageKey>("research");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const projectId = project?.id ?? null;

  const load = useCallback(async (): Promise<{ stages: Stage[]; artifacts: Artifact[] } | null> => {
    if (!projectId) return null;
    const [s, a] = await Promise.all([
      supabase
        .from("project_stages")
        .select("id,project_id,stage_key,status,current_artifact_id")
        .eq("project_id", projectId),
      supabase
        .from("artifacts")
        .select("id,project_id,stage_key,version,status,content_text,created_at")
        .eq("project_id", projectId)
        .order("version", { ascending: false }),
    ]);
    if (s.error || a.error) {
      setError(s.error?.message ?? a.error?.message ?? "Gagal memuat data.");
      return null;
    }
    const result = { stages: (s.data ?? []) as Stage[], artifacts: (a.data ?? []) as Artifact[] };
    setStages(result.stages);
    setArtifacts(result.artifacts);
    return result;
  }, [projectId]);

  useEffect(() => {
    setError(null);
    setStages([]);
    setArtifacts([]);
    setActive("research");
    setText("");
    if (!projectId) return;
    setLoading(true);
    load().finally(() => setLoading(false));
  }, [projectId, load]);

  const stageOf = (k: StageKey) => stages.find((s) => s.stage_key === k);
  const artifactsOf = (k: StageKey) => artifacts.filter((a) => a.stage_key === k);
  const isLocked = (i: number) => i > 0 && stageOf(STAGES[i - 1].key)?.status !== "approved";

  function selectStage(k: StageKey) {
    setActive(k);
    setError(null);
    setText(artifactsOf(k)[0]?.content_text ?? "");
  }

  async function run(fn: () => Promise<string | null>) {
    setBusy(true);
    setError(null);
    try {
      const err = await fn();
      if (err) setError(err);
      await load();
    } finally {
      setBusy(false);
    }
  }

  const stage = stageOf(active);
  const list = artifactsOf(active);
  const latest = list[0];
  const activeIndex = STAGES.findIndex((s) => s.key === active);
  const meta = STAGES[activeIndex];
  const locked = isLocked(activeIndex);

  function saveVersion() {
    if (!stage || !projectId || text.trim() === "") return;
    void run(async () => {
      const version = (latest?.version ?? 0) + 1;
      const ins = await supabase
        .from("artifacts")
        .insert({
          project_id: projectId,
          stage_key: active,
          version,
          status: "needs_review",
          content_type: "text/plain",
          content_text: text.trim(),
        })
        .select("id")
        .single();
      if (ins.error || !ins.data) return ins.error?.message ?? "Gagal menyimpan versi.";
      const upd = await supabase
        .from("project_stages")
        .update({ status: "needs_review", current_artifact_id: ins.data.id })
        .eq("id", stage.id);
      return upd.error ? upd.error.message : null;
    });
  }

  function decide(decision: "approved" | "revision_requested") {
    if (!stage || !latest) return;
    void run(async () => {
      const ap = await supabase
        .from("approvals")
        .insert({ artifact_id: latest.id, decision, note: "" });
      if (ap.error) return ap.error.message;
      const art = await supabase.from("artifacts").update({ status: decision }).eq("id", latest.id);
      if (art.error) return art.error.message;
      const st = await supabase.from("project_stages").update({ status: decision }).eq("id", stage.id);
      return st.error ? st.error.message : null;
    });
  }

  if (projects.length === 0) {
    return (
      <section>
        <h2>Studio Produksi</h2>
        <p className="muted">Belum ada episode. Buat konten dulu di tab “Buat Konten”.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Studio Produksi</h2>
      <label>
        Episode
        <select value={selectedId ?? ""} onChange={(e) => onSelect(e.target.value)}>
          <option value="" disabled>
            Pilih episode…
          </option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </label>

      {!project && <p className="muted">Pilih episode untuk mulai.</p>}

      {project && (
        <>
          <div className="tabs stagetabs" role="tablist" aria-label="Tahap produksi">
            {STAGES.map((s, i) => {
              const st = stageOf(s.key)?.status ?? "not_started";
              const cls = ["tab", s.key === active ? "active" : "", isLocked(i) ? "locked" : ""]
                .filter(Boolean)
                .join(" ");
              return (
                <button key={s.key} className={cls} role="tab" onClick={() => selectStage(s.key)}>
                  {s.label}
                  {st === "approved" && <span aria-label="disetujui"> ✓</span>}
                </button>
              );
            })}
          </div>

          {loading && <p className="muted">Memuat…</p>}
          {error && <div className="note error">{error}</div>}

          {!loading && !stage && (
            <div className="note error">Tahap ini belum ada di database untuk episode ini.</div>
          )}

          {stage && (
            <div className="card">
              <div className="row">
                <h3>{meta.label}</h3>
                <span className="badge">{STATUS_LABEL[stage.status] ?? stage.status}</span>
              </div>
              {meta.checkpoint && <p className="muted small">{meta.checkpoint}</p>}

              {locked ? (
                <div className="note info">
                  Tahap ini terkunci sampai tahap “{STAGES[activeIndex - 1].label}” disetujui.
                </div>
              ) : (
                <>
                  <button disabled title="Penyedia AI belum dikonfigurasi">
                    Buat otomatis dengan AI · belum dikonfigurasi
                  </button>

                  <label>
                    Isi tahap ini (tulis manual)
                    <textarea
                      rows={8}
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Tulis atau tempel hasil tahap ini, lalu simpan sebagai versi baru."
                    />
                  </label>
                  <button className="primary" disabled={busy || text.trim() === ""} onClick={saveVersion}>
                    Simpan sebagai versi {(latest?.version ?? 0) + 1}
                  </button>

                  {latest && (
                    <div className="row actions">
                      <button
                        className="primary"
                        disabled={busy || latest.status !== "needs_review"}
                        onClick={() => decide("approved")}
                      >
                        Setujui v{latest.version}
                      </button>
                      <button
                        disabled={busy || latest.status !== "needs_review"}
                        onClick={() => decide("revision_requested")}
                      >
                        Minta revisi
                      </button>
                    </div>
                  )}

                  {list.length > 0 && (
                    <details>
                      <summary>Riwayat versi ({list.length})</summary>
                      <ul className="plain">
                        {list.map((a) => (
                          <li key={a.id}>
                            v{a.version} · <span className="badge">{STATUS_LABEL[a.status] ?? a.status}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
