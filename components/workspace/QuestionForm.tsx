"use client";

import type { FormEvent } from "react";

type QuestionFormProps = {
  question: string;
  onQuestionChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitting: boolean;
};

const MAX_QUESTION_LENGTH = 500;

export default function QuestionForm({
  question,
  onQuestionChange,
  onSubmit,
  submitting,
}: QuestionFormProps) {
  return (
    <form
      className="rounded-card border border-line bg-surface p-5 sm:p-6"
      onSubmit={onSubmit}
    >
      <label className="font-semibold" htmlFor="question">
        Que veux-tu savoir sur ce document ?
      </label>
      <textarea
        className="mt-3 min-h-32 w-full resize-y rounded-input border border-line bg-bg px-3 py-3 text-ink placeholder:text-muted"
        id="question"
        maxLength={MAX_QUESTION_LENGTH}
        onChange={(event) => onQuestionChange(event.currentTarget.value)}
        placeholder="Écris ta question ici…"
        value={question}
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          {question.length} / {MAX_QUESTION_LENGTH} caractères
        </p>
        <button
          className="min-h-11 rounded-input bg-primary px-5 py-2 font-semibold text-on-primary enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={submitting}
          type="submit"
        >
          {submitting ? "Recherche en cours…" : "Poser la question"}
        </button>
      </div>
    </form>
  );
}
