import { useState } from "react";
import type { FormEvent } from "react";
import { supabase, supabaseConfigured } from "../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"masuk" | "daftar">("masuk");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMsg(null);
    setBusy(true);
    try {
      if (mode === "masuk") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setMsg({ kind: "error", text: error.message });
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setMsg({ kind: "error", text: error.message });
        } else if (!data.session) {
          setMsg({
            kind: "info",
            text: "Akun dibuat. Cek email Anda untuk konfirmasi, lalu masuk.",
          });
          setMode("masuk");
        }
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login">
      <h1>AIMUN Studio</h1>
      <p className="muted">Studio produksi konten horor edukasi</p>
      {!supabaseConfigured && (
        <div className="note error">
          Konfigurasi Supabase belum diisi (VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY).
        </div>
      )}
      <form onSubmit={submit} className="card">
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Kata sandi
          <input
            type="password"
            autoComplete={mode === "masuk" ? "current-password" : "new-password"}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {msg && <div className={`note ${msg.kind}`}>{msg.text}</div>}
        <button className="primary" disabled={busy || !supabaseConfigured}>
          {busy ? "Memproses…" : mode === "masuk" ? "Masuk" : "Buat akun"}
        </button>
        <button
          type="button"
          className="link"
          onClick={() => {
            setMsg(null);
            setMode(mode === "masuk" ? "daftar" : "masuk");
          }}
        >
          {mode === "masuk" ? "Belum punya akun? Daftar" : "Sudah punya akun? Masuk"}
        </button>
      </form>
    </div>
  );
}
