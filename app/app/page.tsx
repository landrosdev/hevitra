import Link from "next/link";

export default function AppPlaceholder() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-semibold text-primary">Hevitra</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        Votre espace documentaire arrive bientôt.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
        Cette page accueillera le choix d’un document, l’envoi de PDF et les réponses avec leurs passages sources.
      </p>
      <Link
        className="mt-8 w-fit rounded-input border border-line px-5 py-3 font-semibold text-ink hover:bg-surface"
        href="/"
      >
        Revenir à l’accueil
      </Link>
    </main>
  );
}
