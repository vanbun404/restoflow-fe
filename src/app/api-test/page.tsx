"use client";

import { useState, type FormEvent } from "react";
import { api, ApiClientError } from "@/lib/api/client";
import { safeErrorMessage } from "@/lib/api/error-codes";

type Profile = { id: string; fullName: string; email: string; roles: string[] };
type Auth = { accessToken: string; profile: Profile; expiresAt: string };
type Table = { id: string; code: string; area: string | null; state: string; capacity: number };
type Page = { items: Table[]; page: number; total: number };

export default function ApiTestPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tables, setTables] = useState<Table[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [health, setHealth] = useState("");

  function showError(cause: unknown) {
    if (cause instanceof ApiClientError) {
      setError(`${safeErrorMessage(cause.code)} (${cause.code}${cause.requestId ? `, ${cause.requestId}` : ""})${cause.retryAfter ? ` Thử lại sau: ${cause.retryAfter}` : ""}`);
    } else setError("Không thể thực hiện yêu cầu.");
  }
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(""); setTables(null);
    try {
      const result = await api<Auth>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      setToken(result.accessToken); setProfile(result.profile); setPassword("");
    } catch (cause) { setToken(""); setProfile(null); showError(cause); }
    finally { setLoading(false); }
  }
  async function loadTables() {
    setLoading(true); setError("");
    try {
      const me = await api<Profile>("/auth/me", {}, token);
      const result = await api<Page>("/tables?page=1&limit=20", {}, token);
      setProfile(me); setTables(result.items);
    } catch (cause) { showError(cause); }
    finally { setLoading(false); }
  }
  async function checkHealth() {
    setLoading(true); setError("");
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE_URL;
      if (!base) throw new Error("missing base URL");
      const response = await fetch(`${base.replace(/\/$/, "").replace(/\/v1$/, "")}/health`, { cache: "no-store" });
      if (!response.ok) throw new Error("health failed");
      const result: { status: string } = await response.json();
      setHealth(result.status === "ok" ? "Backend hoạt động" : "Backend chưa sẵn sàng");
    } catch { setHealth(""); setError("Không kiểm tra được kết nối backend."); }
    finally { setLoading(false); }
  }
  return (
    <main style={{ maxWidth: 720, margin: "3rem auto", padding: "0 1rem", fontFamily: "sans-serif" }}>
      <h1>Kiểm tra kết nối API</h1>
      <p>Đăng nhập bằng tài khoản test, sau đó tải thông tin cá nhân và danh sách bàn.</p>
      <button type="button" onClick={checkHealth} disabled={loading}>Kiểm tra backend</button>
      {health && <p>{health}</p>}
      <form onSubmit={login} style={{ display: "grid", gap: 12, margin: "1rem 0" }}>
        <label>Email <input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Mật khẩu <input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
        <button type="submit" disabled={loading}>Đăng nhập</button>
      </form>
      {profile && <p>Đã đăng nhập: {profile.fullName} ({profile.roles.join(", ")})</p>}
      <button type="button" onClick={loadTables} disabled={!token || loading}>Tải danh sách bàn</button>
      {loading && <p>Đang tải…</p>}
      {error && <p role="alert">{error}</p>}
      {tables && (tables.length ? <ul>{tables.map(table => <li key={table.id}>{table.code} — {table.state} — {table.capacity} chỗ</li>)}</ul> : <p>Không có bàn.</p>)}
    </main>
  );
}
