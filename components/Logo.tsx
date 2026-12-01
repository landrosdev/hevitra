/* Logo Hevitra : une page avec une ligne surlignée */
type LogoProps = {
  className?: string;
  title?: string;
};

export default function Logo({ className, title = "Hevitra" }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label={title}>
      <rect width="32" height="32" rx="8" fill="var(--primary)" />
      <rect x="9" y="6" width="14" height="20" rx="2" fill="var(--surface)" />
      <rect x="12" y="10" width="8" height="2" rx="1" fill="var(--muted)" />
      <rect x="11" y="14.5" width="10" height="3" rx="1" fill="var(--highlight)" />
      <rect x="12" y="15.5" width="8" height="1" rx="0.5" fill="var(--on-highlight)" />
      <rect x="12" y="20" width="5" height="2" rx="1" fill="var(--muted)" />
    </svg>
  );
}
