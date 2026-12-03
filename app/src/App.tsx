import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./lib/supabase";
import type { Project } from "./lib/types";
import Login from "./components/Login";
import Home from "./components/Home";
import CreateContent from "./components/CreateContent";
import Studio from "./components/Studio";
import Library from "./components/Library";
import Settings from "./components/Settings";

type TabKey = "beranda" | "buat" | "studio" | "perpustakaan" | "pengaturan";

const TABS: { key: TabKey; label: string }[] = [
  { key: "beranda", label: "Beranda" },
  { key: "buat", label: "Buat Konten" },
  { key: "studio", label: "Studio Produksi" },
  { key: "perpustakaan", label: "Perpustakaan" },
  { key: "pengaturan", label: "Pengaturan" },
];

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<TabKey>("beranda");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  const reload = useCallback(async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("id,title,brief,status,content_pillar,created_at")
      .order("created_at", { ascending: false });
    if (error) {
      setLoadError(error.message);
      return;
    }
    setLoadError(null);
    setProjects((data ?? []) as Project[]);
  }, []);

  useEffect(() => {
    if (session) void reload();
    else setProjects([]);
  }, [session, reload]);

  function openStudio(id: string) {
    setSelectedId(id);
    setTab("studio");
  }

  if (!ready) return <div className="center muted">Memuat…</div>;
  if (!session) return <Login />;

  return (
    <div className="app">
      <header className="topbar">
        <strong>AIMUN Studio</strong>
      </header>
      <nav className="tabs" aria-label="Navigasi utama">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={t.key === tab ? "tab active" : "tab"}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <main className="content">
        {loadError && <div className="note error">Gagal memuat project: {loadError}</div>}
        {tab === "beranda" && <Home projects={projects} onOpen={openStudio} onCreate={() => setTab("buat")} />}
        {tab === "buat" && (
          <CreateContent
            onCreated={async (id) => {
              await reload();
              openStudio(id);
            }}
          />
        )}
        {tab === "studio" && (
          <Studio projects={projects} selectedId={selectedId} onSelect={setSelectedId} />
        )}
        {tab === "perpustakaan" && <Library projects={projects} onOpen={openStudio} />}
        {tab === "pengaturan" && <Settings email={session.user.email ?? ""} />}
      </main>
    </div>
  );
}
