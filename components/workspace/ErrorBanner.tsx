"use client";

import type { ApiError } from "../../lib/api";

type ErrorBannerProps = {
  error: ApiError | null;
  onRetry?: () => void;
};

export default function ErrorBanner({ error, onRetry }: ErrorBannerProps) {
  if (!error) return null;

  return (
    <div
      className="flex flex-col gap-3 rounded-card border border-danger bg-surface p-4 text-ink sm:flex-row sm:items-center sm:justify-between"
      role="alert"
      aria-live="assertive"
    >
      <p>{error.message}</p>
      {error.recovery === "retry" && onRetry ? (
        <button
          className="min-h-10 shrink-0 rounded-input border border-line px-4 py-2 font-semibold hover:bg-bg"
          onClick={onRetry}
          type="button"
        >
          Réessayer
        </button>
      ) : null}
    </div>
  );
}
