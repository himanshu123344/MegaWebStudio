"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { inputCls, labelCls } from "./ui";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Login failed.");
        setLoading(false);
        return;
      }
      setPassword("");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={login} className="w-full max-w-sm rounded-3xl bg-[#111828] border border-white/10 p-8 shadow-2xl shadow-black/50">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3B6EF5] to-[#6D5DF6] flex items-center justify-center mb-5">
          <Lock className="w-5 h-5 text-white" aria-hidden />
        </div>
        <h1 className="text-2xl font-extrabold text-white">Admin Login</h1>
        <p className="text-sm text-slate-400 mt-1.5">Sign in to manage Meta Web Studio</p>

        <label className={`${labelCls} mt-6`} htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          autoFocus
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@example.com"
          className={inputCls}
        />

        <label className={`${labelCls} mt-4`} htmlFor="pw">Password</label>
        <input
          id="pw"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className={inputCls}
        />

        {error && (
          <p role="alert" className="text-xs text-rose-400 mt-3">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading || !email || !password}
          className="mt-5 w-full py-3 rounded-xl bg-gradient-to-r from-[#3B6EF5] to-[#6D5DF6] text-sm font-bold text-white disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />} Sign in
        </button>
      </form>
    </main>
  );
}
