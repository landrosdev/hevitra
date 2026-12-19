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
        <label className="text-sm font-medium" htmlFor="document-file">
          Fichier PDF
        </label>
        <input
          accept="application/pdf,.pdf"
          className="block min-w-0 w-full rounded-input border border-line bg-bg px-3 py-2 text-sm file:mr-3 file:rounded-input file:border-0 file:bg-primary file:px-3 file:py-2 file:font-semibold file:text-on-primary"
          disabled={disabled || uploading}
          id="document-file"
          onChange={(event) => setFile(event.currentTarget.files?.[0] ?? null)}
          type="file"
        />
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
