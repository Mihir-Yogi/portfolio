import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-paper-2/60 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ink font-serif text-lg text-paper">MY</span>
          <h1 className="mt-4 text-xl font-semibold tracking-tight">Sign in to admin</h1>
          <p className="mt-1 text-sm text-muted">Manage your portfolio content.</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
