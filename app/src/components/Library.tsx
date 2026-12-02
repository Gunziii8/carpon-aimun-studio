import type { Project } from "../lib/types";
import { PILLARS, STATUS_LABEL } from "../lib/types";

interface Props {
  projects: Project[];
  onOpen: (id: string) => void;
}

export default function Library({ projects, onOpen }: Props) {
  return (
    <section>
      <h2>Perpustakaan</h2>
      {projects.length === 0 ? (
        <p className="muted">Belum ada episode.</p>
      ) : (
        <div className="grid">
          {projects.map((p) => (
            <button key={p.id} className="card item" onClick={() => onOpen(p.id)}>
              <strong>{p.title}</strong>
              <span className="muted">
                {PILLARS.find((x) => x.value === p.content_pillar)?.label ?? "Tanpa kategori"}
              </span>
              <span className="muted small">{new Date(p.created_at).toLocaleDateString("id-ID")}</span>
              <span className="badge">{STATUS_LABEL[p.status] ?? p.status}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
