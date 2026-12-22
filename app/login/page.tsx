"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen grid md:grid-cols-2 bg-white">

      {/* Left branding panel */}
      <section className="hidden md:flex flex-col justify-between bg-gradient-to-br from-teal-900 to-emerald-700 p-16 text-white">

        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl font-bold text-teal-800">
              +
            </div>
            <span className="text-sm font-semibold tracking-widest">
              HCMIS
            </span>
          </div>

          <h1 className="mt-20 text-5xl font-bold leading-tight">
            Nyakabungo<br />
            Health Center
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-teal-100">
            Integrated Health Center Management System.
            One platform for managing operations, resources,
            staff and performance.
          </p>
        </div>

        <div>
          <div className="mb-5 h-1 w-16 rounded bg-emerald-300" />
          <p className="text-sm text-teal-100">
            Better management. Better healthcare.
          </p>
          <p className="mt-8 text-xs text-teal-200">
            © 2026 Nyakabungo Health Center
          </p>
        </div>

      </section>

      {/* Login panel */}
      <section className="flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          <div className="mb-10 md:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-800 text-3xl font-bold text-white">
              +
            </div>
            <h1 className="mt-4 text-xl font-bold text-slate-900">
              Nyakabungo Health Center
            </h1>
          </div>

          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
            Welcome Back
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Sign in
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            Enter your account details to access HCMIS.
          </p>

          <form
            className="mt-10 space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-4 text-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-50"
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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-4 pr-20 text-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-teal-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" className="accent-teal-700" />
                Remember me
              </label>

              <span className="font-semibold text-teal-700">
                Forgot password?
              </span>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-teal-800 py-4 font-semibold text-white shadow-lg transition hover:bg-teal-900"
            >
              Sign In
            </button>

          </form>

          <div className="mt-10 border-t border-slate-100 pt-6 text-center">
            <p className="text-xs text-slate-400">
              Authorized personnel only.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              HCMIS | Nyakabungo Health Center
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}
