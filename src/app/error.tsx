"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-2xl border border-white/[0.08] bg-surface-elevated p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/15">
          <AlertCircle className="h-6 w-6 text-rose-400" aria-hidden />
        </div>
        <h1 className="mt-4 text-lg font-semibold text-white">
          Could not load dashboard
        </h1>
        <p className="mt-2 text-sm text-white/55">
          We could not connect to the learning database. Verify your Supabase
          credentials in{" "}
          <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-violet-300">
            .env.local
          </code>{" "}
          and ensure the courses table exists.
        </p>
        {error.message && (
          <p className="mt-3 rounded-lg bg-black/30 px-3 py-2 font-mono text-xs text-white/40">
            {error.message}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Try again
        </button>
      </div>
    </div>
  );
}
