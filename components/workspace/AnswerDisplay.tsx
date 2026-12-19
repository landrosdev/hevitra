"use client";

import type { QuestionSource } from "../../lib/api";

type AnswerDisplayProps = {
  answer: string;
  sources: QuestionSource[];
};

export default function AnswerDisplay({ answer, sources }: AnswerDisplayProps) {
  const sourceNumbers = new Set(sources.map((source) => source.number));
  const answerParts = answer.split(/(\[\d+\])/g);

  return (
    <section
      aria-labelledby="answer-title"
      className="rounded-card border border-line bg-surface p-5 sm:p-6"
    >
      <h2 className="text-lg font-semibold" id="answer-title">
        Réponse
      </h2>
      <p className="mt-3 whitespace-pre-wrap leading-7">
        {answerParts.map((part, index) => {
          const citation = /^\[(\d+)\]$/.exec(part);
          if (!citation) return part;

          const number = Number(citation[1]);
          return sourceNumbers.has(number) ? (
            <a
              className="mx-0.5 rounded-chip bg-highlight px-2 py-0.5 font-semibold text-on-highlight underline decoration-transparent hover:decoration-current"
              href={`#source-${number}`}
              key={`${part}-${index}`}
            >
              {part}
            </a>
          ) : (
            <span
              className="mx-0.5 rounded-chip bg-highlight px-2 py-0.5 font-semibold text-on-highlight"
              key={`${part}-${index}`}
            >
              {part}
            </span>
          );
        })}
      </p>

      {sources.length > 0 ? (
        <div className="mt-6 border-t border-line pt-5">
          <h3 className="font-semibold">Sources</h3>
          <ol className="mt-3 space-y-3">
            {sources.map((source) => (
              <li
                className="min-w-0 rounded-input border border-line p-4"
                id={`source-${source.number}`}
                key={source.number}
              >
                <h4 className="font-semibold">
                  <span className="mr-2 inline-flex min-h-7 min-w-7 items-center justify-center rounded-chip bg-highlight px-2 text-sm text-on-highlight">
                    {source.number}
                  </span>
                  {source.page === null
                    ? "Page non précisée"
                    : `Page ${source.page}`}
                </h4>
                <p className="mt-2 break-words text-sm leading-6 text-muted">
                  {source.excerpt}
                </p>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
