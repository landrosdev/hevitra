import Link from "next/link";
import { ArrowUpRight, FileText, Highlighter, Upload } from "lucide-react";
import HealthPing from "../components/HealthPing";
import Logo from "../components/Logo";
import { EXTERNAL_LINKS, PDF_LIMITS } from "../lib/config";

const steps = [
  {
    title: "Choisissez un document",
    description: "Commencez avec un exemple ou préparez votre propre PDF.",
  },
  {
    title: "Posez votre question",
    description: "Demandez une explication précise, avec vos mots.",
  },
  {
    title: "Retrouvez la source",
    description: "Lisez une réponse accompagnée des passages qui l’étayent.",
  },
];

export default function Home() {
  return (
    <>
      <HealthPing />
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">
        <header className="flex items-center justify-between border-b border-line py-5">
          <Link className="flex items-center gap-3 rounded-input" href="/" aria-label="Hevitra, accueil">
            <Logo className="h-9 w-9" />
            <span className="text-lg font-semibold tracking-tight">Hevitra</span>
          </Link>
          <Link
            className="rounded-input px-3 py-2 text-sm font-medium text-muted hover:text-ink"
            href="/app"
          >
            Ouvrir l’espace
          </Link>
        </header>

        <section className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-primary">
              <Highlighter aria-hidden="true" size={18} />
              Un document, des réponses vérifiables
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl sm:leading-[1.08]">
              Posez vos questions à un document.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Hevitra vous répond à partir de son contenu et montre les passages sources pour retrouver l’information.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-input bg-primary px-5 py-3 text-center font-semibold text-on-primary hover:opacity-90"
                href="/app"
              >
                <FileText aria-hidden="true" size={18} />
                Essayer avec un document d’exemple
              </Link>
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-input border border-line bg-surface px-5 py-3 text-center font-semibold text-ink hover:border-primary"
                href="/app"
              >
                <Upload aria-hidden="true" size={18} />
                Envoyer mon PDF
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">
              N’envoyez pas de documents confidentiels.
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-lg">
            <div className="rounded-card border border-line bg-surface p-6 sm:p-9">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-3">
                  <Logo className="h-8 w-8" />
                  <div>
                    <p className="font-semibold">Réponse avec ses sources</p>
                    <p className="text-sm text-muted">Extrait du document · page 4</p>
                  </div>
                </div>
                <FileText aria-hidden="true" className="text-muted" size={20} />
              </div>
              <blockquote className="py-7 text-xl leading-9">
                « Une bonne explication ne se contente pas d’affirmer : elle montre{" "}
                <mark className="rounded-input bg-highlight px-1 text-on-highlight">
                  le passage qui permet de vérifier la réponse
                </mark>
                . »
              </blockquote>
              <figcaption className="flex items-start gap-3 border-t border-line pt-4 text-sm leading-6 text-muted">
                <span className="mt-0.5 rounded-input bg-highlight px-2 py-0.5 font-semibold text-on-highlight">
                  1
                </span>
                Le passage surligné relie directement la réponse à la page d’origine.
              </figcaption>
            </div>
            <span aria-hidden="true" className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-card border border-line bg-bg" />
          </figure>
        </section>

        <section aria-labelledby="how-it-works" className="border-t border-line py-12 sm:py-16">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl" id="how-it-works">
                Comment ça marche
              </h2>
              <p className="mt-2 text-muted">Du document à la source, en trois étapes.</p>
            </div>
            <ArrowUpRight aria-hidden="true" className="hidden text-primary sm:block" size={24} />
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li className="border-t-2 border-primary pt-4" key={step.title}>
                <p className="text-sm font-semibold text-primary">Étape {index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-sm leading-7 text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="pdf-limits"
          className="mb-12 flex flex-col gap-5 rounded-card border border-line bg-surface p-6 sm:mb-16 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <h2 className="text-xl font-semibold" id="pdf-limits">
              Pour les PDF envoyés
            </h2>
            <p className="mt-2 max-w-xl leading-7 text-muted">
              La démonstration accepte des documents de {PDF_LIMITS.maxPages} pages maximum et jusqu’à{" "}
              {PDF_LIMITS.maxSizeLabel}.
            </p>
          </div>
          <p className="shrink-0 text-sm font-medium text-ink">
            {PDF_LIMITS.maxPages} pages <span aria-hidden="true">/</span> {PDF_LIMITS.maxSizeLabel}
          </p>
        </section>

        <footer className="flex flex-col gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Hevitra un assistant documentaire.</p>
          <nav aria-label="Liens externes" className="flex gap-5">
            <a className="inline-flex items-center gap-1 rounded-input hover:text-ink" href={EXTERNAL_LINKS.github} rel="noreferrer" target="_blank">
              GitHub <ArrowUpRight aria-hidden="true" size={14} />
            </a>
            <a className="inline-flex items-center gap-1 rounded-input hover:text-ink" href={EXTERNAL_LINKS.portfolio} rel="noreferrer" target="_blank">
              Portfolio <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </nav>
        </footer>
      </main>
    </>
  );
}
