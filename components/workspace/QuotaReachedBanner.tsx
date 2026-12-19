"use client";

import type { ApiError } from "../../lib/api";

type QuotaReachedBannerProps = {
  error: ApiError;
};

export default function QuotaReachedBanner({ error }: QuotaReachedBannerProps) {
  return (
    <div
      className="rounded-card border border-line bg-surface p-4 text-ink"
      role="status"
      aria-live="polite"
    >
      {error.message}
    </div>
  );
}
