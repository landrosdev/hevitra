/* Filigrane décoratif en bas à droite, ignoré par les lecteurs d'écran */
export default function Watermark() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <svg
        viewBox="0 0 32 32"
        className="absolute -right-[18vmin] -bottom-[22vmin] w-[80vmin] h-[80vmin] -rotate-12 text-ink opacity-[0.06]"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <rect x="9" y="6" width="14" height="20" rx="var(--r-input)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <line x1="12" y1="11" x2="20" y2="11" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <line x1="12" y1="16" x2="20" y2="16" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <line x1="12" y1="21" x2="17" y2="21" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
