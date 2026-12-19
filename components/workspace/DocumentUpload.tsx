"use client";

import { useState, type FormEvent } from "react";
import type { ApiError, UploadProgress } from "../../lib/api";
import { PDF_LIMITS } from "../../lib/config";
import ErrorBanner from "./ErrorBanner";

type DocumentUploadProps = {
  disabled: boolean;
  uploading: boolean;
  progress: UploadProgress | null;
  error: ApiError | null;
  onUpload: (file: File) => void;
  onRetry?: () => void;
};

export default function DocumentUpload({
  disabled,
  uploading,
  progress,
  error,
  onUpload,
  onRetry,
}: DocumentUploadProps) {
  const [file, setFile] = useState<File | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || disabled || uploading) return;
    onUpload(file);
  }

  return (
    <section
      aria-labelledby="upload-title"
      className="rounded-card border border-line bg-surface p-5 sm:p-6"
    >
      <h2 className="text-lg font-semibold" id="upload-title">
        Envoyer un PDF
      </h2>
      <p className="mt-1 text-sm leading-6 text-muted">
        Jusqu’à {PDF_LIMITS.maxSizeLabel} et {PDF_LIMITS.maxPages} pages. N’envoyez pas de document confidentiel.
      </p>
      <form className="mt-4 flex flex-col gap-3" onSubmit={submit}>
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <input
            accept="application/pdf,.pdf"
            className="peer sr-only"
            disabled={disabled || uploading}
            id="document-file"
            onChange={(event) => setFile(event.currentTarget.files?.[0] ?? null)}
            type="file"
          />
          <label
            className="inline-flex min-h-11 cursor-pointer items-center rounded-input bg-primary px-4 py-2 font-semibold text-on-primary hover:opacity-90 peer-focus-visible:outline-2 peer-focus-visible:outline-focus peer-focus-visible:outline-offset-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-60"
            htmlFor="document-file"
          >
            Choisir un PDF
          </label>
          <span
            className="min-w-0 break-all text-sm text-muted"
            aria-live="polite"
          >
            {file?.name ?? "Aucun PDF choisi"}
          </span>
        </div>
        <button
          className="min-h-11 w-fit rounded-input bg-primary px-4 py-2 font-semibold text-on-primary enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={disabled || uploading || !file}
          type="submit"
        >
          {uploading ? "Envoi en cours…" : "Envoyer le PDF"}
        </button>
      </form>

      {uploading ? (
        <div className="mt-4" role="status" aria-live="polite">
          <p className="text-sm text-muted">
            {progress?.phase === "processing"
              ? "Fichier envoyé. Analyse du PDF en cours…"
              : progress?.percentage !== null && progress?.percentage !== undefined
                ? `Envoi du fichier : ${progress.percentage} %`
                : "Envoi du fichier…"}
          </p>
          <progress
            aria-label={
              progress?.phase === "processing"
                ? "Analyse du PDF"
                : "Progression de l’envoi"
            }
            className="mt-2 h-2 w-full accent-primary"
            max={100}
            value={
              progress?.phase === "processing"
                ? undefined
                : progress?.percentage ?? undefined
            }
          />
        </div>
      ) : null}

      <div className="mt-4">
        <ErrorBanner error={error} onRetry={onRetry} />
      </div>
    </section>
  );
}
