import Logo from "../components/Logo";

/* Page unique d'Hevitra, les zones seront ajoutées ici */
export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-3 p-4 text-center">
      <Logo className="w-16 h-16" />
      <h1 className="text-3xl font-bold text-ink">Hevitra</h1>
      <p className="text-muted">
        Posez une question sur un document et lisez les{" "}
        <mark className="bg-highlight text-on-highlight rounded-input px-1">passages sources</mark>.
      </p>
    </main>
  );
}
