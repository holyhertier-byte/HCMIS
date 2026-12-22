"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid md:grid-cols-2">

        {/* Left section */}
        <section className="hidden md:flex flex-col justify-between bg-gradient-to-br from-teal-800 to-emerald-600 p-12 text-white">
          <div>
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-3xl">
              ✚
            </div>

            <h1 className="text-4xl font-bold leading-tight">
              Nyakabungo<br />Health Center
            </h1>

            <p className="mt-5 text-lg text-teal-50">
              Integrated Health Center Management System
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">
              Better management.<br />Better healthcare.
            </h2>
            <p className="mt-4 text-sm text-teal-100">
              A centralized platform for managing health center operations,
              staff, resources and performance.
            </p>
          </div>

          <p className="text-xs text-teal-100">
            © 2026 Nyakabungo Health Center
          </p>
        </section>

        {/* Login section */}
        <section className="flex items-center justify-center p-7 sm:p-12">
          <div className="w-full max-w-md">

            <div className="mb-8 md:hidden">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-700 text-3xl text-white">
                ✚
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                Nyakabungo Health Center
              </h1>
            </div>

            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
                Welcome Back
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Sign in
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Enter your credentials to access your account.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3.5 pr-20 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-teal-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-teal-700"
                  />
                  Remember me
                </label>

                <a
                  href="/login/forgot-password"
                  className="text-sm font-semibold text-teal-700 hover:text-teal-900"
                >
                  Forgot password?
                </a>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-teal-700 py-3.5 font-semibold text-white shadow-lg shadow-teal-700/20 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

            </form>

            <p className="mt-8 text-center text-xs text-slate-400">
              Authorized personnel only.
              <br />
              Nyakabungo Health Center Management System
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}
