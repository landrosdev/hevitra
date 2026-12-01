/* Filigrane décoratif derrière tout le contenu, ignoré par les lecteurs d'écran */
export default function Watermark() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 32 32" className="w-[70vmin] h-[70vmin] text-ink opacity-[0.04]">
        <rect x="9" y="6" width="14" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="12" y="10" width="8" height="1.5" rx="0.75" fill="currentColor" />
        <rect x="11" y="14.5" width="10" height="3" rx="1" fill="currentColor" />
        <rect x="12" y="20" width="5" height="1.5" rx="0.75" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 32 32" className="absolute w-[70vmin] h-[70vmin] opacity-[0.07]">
        <rect x="11" y="14.5" width="10" height="3" rx="1" fill="var(--highlight)" />
      </svg>
    </div>
  );
}
