import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Settings({ email }: { email: string }) {
  const [result, setResult] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function testConnection() {
    setBusy(true);
    setResult(null);
    const { count, error } = await supabase
      .from("projects")
      .select("id", { count: "exact", head: true });
    setResult(
      error
        ? `Gagal: ${error.message}`
        : `Terhubung ke database. Jumlah episode milik Anda: ${count ?? 0}.`
    );
    setBusy(false);
  }

  return (
    <section>
      <h2>Pengaturan</h2>
      <div className="card">
        <p>
          Masuk sebagai <strong>{email}</strong>
        </p>
        <button onClick={testConnection} disabled={busy}>
          {busy ? "Menguji…" : "Tes koneksi database"}
        </button>
        {result && <div className="note info">{result}</div>}
      </div>

      <div className="card">
        <h3>Penyedia AI</h3>
        <ul className="plain">
          <li>Riset & naskah (Gemini): <span className="badge">not_configured</span></li>
          <li>Gambar: <span className="badge">not_configured</span></li>
          <li>Suara (ElevenLabs): <span className="badge">not_configured</span></li>
          <li>Animasi AI: <span className="badge">not_configured</span></li>
        </ul>
        <p className="muted small">
          Kunci API disimpan di server, bukan di aplikasi ini. Penyedia akan diaktifkan di tahap berikutnya.
        </p>
      </div>

      <button className="danger" onClick={() => supabase.auth.signOut()}>
        Keluar
      </button>
    </section>
  );
}
