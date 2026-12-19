"use client";

type SessionStatusProps = {
  remainingQuestions: number | null;
  remainingDocuments?: number;
};

export default function SessionStatus({
  remainingQuestions,
  remainingDocuments,
}: SessionStatusProps) {
  if (remainingQuestions === null && remainingDocuments === undefined) return null;

  return (
    <div
      className="flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-3 text-sm text-muted"
      aria-live="polite"
    >
      {remainingQuestions !== null ? (
        <p>
          Questions restantes :{" "}
          <span className="font-semibold text-ink">{remainingQuestions}</span>
        </p>
      ) : null}
      {remainingDocuments !== undefined ? (
        <p>
          Documents disponibles :{" "}
          <span className="font-semibold text-ink">{remainingDocuments}</span>
        </p>
      ) : null}
    </div>
  );
}
