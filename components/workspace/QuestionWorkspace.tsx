"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  apiErrorFromUnknown,
  askQuestion,
  getCurrentSession,
  listDocuments,
  type ApiError,
  type AskQuestionResponse,
  type DocumentView,
  type SessionView,
} from "../../lib/api";
import ColdStartBanner from "./ColdStartBanner";
import ErrorBanner from "./ErrorBanner";
import QuotaReachedBanner from "./QuotaReachedBanner";
import QuestionForm from "./QuestionForm";
import SessionStatus from "./SessionStatus";
import AnswerDisplay from "./AnswerDisplay";

type QuestionWorkspaceProps = {
  documentId: string;
};

export default function QuestionWorkspace({
  documentId,
}: QuestionWorkspaceProps) {
  const [document, setDocument] = useState<DocumentView | null>(null);
  const [session, setSession] = useState<SessionView | null>(null);
  const [answer, setAnswer] = useState<AskQuestionResponse | null>(null);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(true);
  const [asking, setAsking] = useState(false);
  const [coldStart, setColdStart] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const mounted = useRef(false);
  const coldTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadDocument = useCallback(async () => {
    coldTimer.current = setTimeout(() => setColdStart(true), 1800);

    try {
      const currentSession = await getCurrentSession();
      const documents = await listDocuments();
      if (!mounted.current) return;
      setSession(currentSession);
      setDocument(documents.find((item) => item.id === documentId) ?? null);
    } catch (cause) {
      if (mounted.current) setError(apiErrorFromUnknown(cause));
    } finally {
      if (coldTimer.current) clearTimeout(coldTimer.current);
      if (mounted.current) {
        setLoading(false);
        setColdStart(false);
      }
    }
  }, [documentId]);

  useEffect(() => {
    mounted.current = true;
    startupTimer.current = setTimeout(() => void loadDocument(), 0);
    return () => {
      mounted.current = false;
      if (startupTimer.current) clearTimeout(startupTimer.current);
      if (coldTimer.current) clearTimeout(coldTimer.current);
    };
  }, [loadDocument]);

  const submitQuestion = useCallback(async (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (asking || !document) return;

    setAsking(true);
    setAnswer(null);
    setError(null);
    setColdStart(false);
    coldTimer.current = setTimeout(() => setColdStart(true), 1800);

    try {
      const result = await askQuestion({ documentId, question });
      if (!mounted.current) return;
      setAnswer(result);
      setSession((current) =>
        current
          ? { ...current, remainingQuestions: result.remainingQuestions }
          : current,
      );
    } catch (cause) {
      if (mounted.current) setError(apiErrorFromUnknown(cause));
    } finally {
      if (coldTimer.current) clearTimeout(coldTimer.current);
      if (mounted.current) {
        setAsking(false);
        setColdStart(false);
      }
    }
  }, [asking, document, documentId, question]);

  const quotaReached = error?.code === "DAILY_LLM_LIMIT" ? error : null;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-7 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col gap-4">
        <Link
          className="w-fit rounded-input text-sm font-semibold text-primary underline decoration-transparent underline-offset-4 hover:decoration-current"
          href="/app"
        >
          ← Tous les documents
        </Link>
        <div>
          <h1 className="break-words text-3xl font-semibold tracking-tight sm:text-4xl">
            {document?.title ?? (loading ? "Chargement du document…" : "Document")}
          </h1>
          {document?.pageCount !== null && document?.pageCount !== undefined ? (
            <p className="mt-2 text-sm text-muted">
              {document.pageCount} {document.pageCount === 1 ? "page" : "pages"}
            </p>
          ) : null}
        </div>
      </header>

      <ColdStartBanner visible={coldStart} />
      <SessionStatus remainingQuestions={session?.remainingQuestions ?? null} />

      {error && quotaReached ? (
        <QuotaReachedBanner error={quotaReached} />
      ) : (
        <ErrorBanner
          error={error}
          onRetry={() => {
            if (document) {
              void submitQuestion();
            } else {
              setLoading(true);
              setError(null);
              setDocument(null);
              setColdStart(false);
              void loadDocument();
            }
          }}
        />
      )}

      {loading ? (
        <div
          className="h-44 animate-pulse rounded-card border border-line bg-surface"
          role="status"
          aria-label="Chargement du document"
        />
      ) : document ? (
        <>
          <QuestionForm
            onQuestionChange={setQuestion}
            onSubmit={(event) => void submitQuestion(event)}
            question={question}
            submitting={asking}
          />
          {asking ? (
            <p className="text-sm text-muted" role="status" aria-live="polite">
              Recherche dans le document…
            </p>
          ) : null}
          {answer ? (
            <AnswerDisplay answer={answer.answer} sources={answer.sources} />
          ) : null}
        </>
      ) : (
        <section className="rounded-card border border-line bg-surface p-6">
          <h2 className="text-lg font-semibold">Document indisponible</h2>
          <p className="mt-2 leading-7 text-muted">
            Ce document n’est pas accessible dans ta session. Choisis-en un autre.
          </p>
          <Link
            className="mt-5 inline-flex min-h-11 items-center rounded-input bg-primary px-5 py-2 font-semibold text-on-primary hover:opacity-90"
            href="/app"
          >
            Choisir un document
          </Link>
        </section>
      )}
    </main>
  );
}
