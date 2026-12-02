import type { Project } from "../lib/types";
import { PILLARS, STATUS_LABEL } from "../lib/types";

interface Props {
  projects: Project[];
  onOpen: (id: string) => void;
  onCreate: () => void;
}

export default function Home({ projects, onOpen, onCreate }: Props) {
  const active = projects.filter((p) => p.status === "active" || p.status === "draft").length;
  const recent = projects.slice(0, 4);

  return (
    <section>
      <div className="stats">
        <div className="card stat">
          <span className="num">{projects.length}</span>
          <span className="muted">Total episode</span>
        </div>
        <div className="card stat">
          <span className="num">{active}</span>
          <span className="muted">Sedang dikerjakan</span>
        </div>
      </div>

      <button className="primary wide" onClick={onCreate}>
        + Buat konten baru
      </button>

      <h2>Terbaru</h2>
      {recent.length === 0 ? (
        <p className="muted">Belum ada episode. Mulai dari satu ide.</p>
      ) : (
        <div className="grid">
          {recent.map((p) => (
            <button key={p.id} className="card item" onClick={() => onOpen(p.id)}>
              <strong>{p.title}</strong>
              <span className="muted">
                {PILLARS.find((x) => x.value === p.content_pillar)?.label ?? "Tanpa kategori"}
              </span>
              <span className="badge">{STATUS_LABEL[p.status] ?? p.status}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
