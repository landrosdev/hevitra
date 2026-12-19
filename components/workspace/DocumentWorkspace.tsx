"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  apiErrorFromUnknown,
  getCurrentSession,
  getRemainingDocumentCount,
  listDocuments,
  uploadDocument,
  type ApiError,
  type DocumentView,
  type SessionView,
  type UploadProgress,
} from "../../lib/api";
import ColdStartBanner from "./ColdStartBanner";
import DocumentList from "./DocumentList";
import DocumentUpload from "./DocumentUpload";
import ErrorBanner from "./ErrorBanner";
import SessionStatus from "./SessionStatus";

export default function DocumentWorkspace() {
  const [documents, setDocuments] = useState<DocumentView[]>([]);
  const [session, setSession] = useState<SessionView | null>(null);
  const [loading, setLoading] = useState(true);
  const [coldStart, setColdStart] = useState(false);
  const [pageError, setPageError] = useState<ApiError | null>(null);
  const [uploadError, setUploadError] = useState<ApiError | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<UploadProgress | null>(null);
  const [lastFile, setLastFile] = useState<File | null>(null);
  const mounted = useRef(false);
  const coldTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadWorkspace = useCallback(async () => {
    coldTimer.current = setTimeout(() => setColdStart(true), 1800);

    try {
      const currentSession = await getCurrentSession();
      const availableDocuments = await listDocuments();
      if (!mounted.current) return;
      setSession(currentSession);
      setDocuments(availableDocuments);
    } catch (error) {
      if (mounted.current) setPageError(apiErrorFromUnknown(error));
    } finally {
      if (coldTimer.current) clearTimeout(coldTimer.current);
      if (mounted.current) {
        setLoading(false);
        setColdStart(false);
      }
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    startupTimer.current = setTimeout(() => void loadWorkspace(), 0);
    return () => {
      mounted.current = false;
      if (startupTimer.current) clearTimeout(startupTimer.current);
      if (coldTimer.current) clearTimeout(coldTimer.current);
    };
  }, [loadWorkspace]);

  const upload = useCallback(async (file: File) => {
    setLastFile(file);
    setUploadError(null);
    setProgress(null);
    setUploading(true);

    let uploaded = false;
    try {
      await uploadDocument(file, setProgress);
      uploaded = true;
    } catch (error) {
      if (mounted.current) setUploadError(apiErrorFromUnknown(error));
    } finally {
      if (mounted.current) setUploading(false);
    }

    if (uploaded && mounted.current) {
      setLoading(true);
      setPageError(null);
      setColdStart(false);
      await loadWorkspace();
    }
  }, [loadWorkspace]);

  const remainingDocuments = getRemainingDocumentCount(documents);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col gap-5">
        <Link
          className="w-fit rounded-input text-sm font-semibold text-primary underline decoration-transparent underline-offset-4 hover:decoration-current"
          href="/"
        >
          Hevitra
        </Link>
        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Choisis un document
          </h1>
          <p className="mt-3 text-base leading-7 text-muted sm:text-lg">
            Pose tes questions à un document et vérifie chaque réponse grâce aux passages sources.
          </p>
        </div>
      </header>

      <ColdStartBanner visible={coldStart} />
      <SessionStatus
        remainingDocuments={loading ? undefined : remainingDocuments}
        remainingQuestions={session?.remainingQuestions ?? null}
      />
      <ErrorBanner
        error={pageError}
        onRetry={() => {
          setLoading(true);
          setPageError(null);
          setColdStart(false);
          void loadWorkspace();
        }}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
        <section aria-labelledby="documents-title" className="min-w-0">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-xl font-semibold" id="documents-title">
              Documents d’exemple et envoyés
            </h2>
            {loading ? (
              <span className="text-sm text-muted" role="status">
                Chargement…
              </span>
            ) : null}
          </div>
          {loading && documents.length === 0 ? (
            <div className="h-28 animate-pulse rounded-card border border-line bg-surface" />
          ) : (
            <DocumentList documents={documents} />
          )}
        </section>

        <div className="min-w-0">
          <DocumentUpload
            disabled={loading || remainingDocuments === 0}
            error={uploadError}
            onRetry={
              lastFile && uploadError?.recovery === "retry"
                ? () => void upload(lastFile)
                : undefined
            }
            onUpload={(file) => void upload(file)}
            progress={progress}
            uploading={uploading}
          />
          {remainingDocuments === 0 ? (
            <p className="mt-3 text-sm text-muted" role="status">
              La limite de documents pour cette session est atteinte.
            </p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
