"use client";

import Link from "next/link";
import type { DocumentView } from "../../lib/api";

type DocumentListProps = {
  documents: DocumentView[];
};

export default function DocumentList({ documents }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <p className="rounded-card border border-line bg-surface p-5 text-muted">
        Aucun document disponible pour le moment. Envoyez un PDF pour commencer.
      </p>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {documents.map((document) => (
        <li key={document.id}>
          <Link
            className="flex h-full min-w-0 flex-col gap-3 rounded-card border border-line bg-surface p-5 hover:border-primary focus-visible:border-primary"
            href={`/app/${document.id}`}
          >
            <span className="font-semibold leading-6 text-ink [overflow-wrap:anywhere]">
              {document.title}
            </span>
            <span className="text-sm text-muted">
              {document.pageCount === null
                ? "Nombre de pages non précisé"
                : `${document.pageCount} ${document.pageCount === 1 ? "page" : "pages"}`}
            </span>
            {document.isExample ? (
              <span className="mt-auto w-fit rounded-chip bg-highlight px-3 py-1 text-xs font-semibold text-on-highlight">
                Document d’exemple
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
