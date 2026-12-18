/* Logo Hevitra : une page avec une ligne surlignée */
type LogoProps = {
  className?: string;
  title?: string;
};

export default function Logo({ className, title = "Hevitra" }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label={title}>
      <rect width="32" height="32" rx="var(--r-card)" fill="var(--logo-bg)" />
      <rect x="9" y="6" width="14" height="20" rx="var(--r-input)" fill="var(--logo-page)" />
      <rect x="12" y="10" width="8" height="2" rx="var(--r-input)" fill="var(--logo-line)" />
      <rect x="11" y="14.5" width="10" height="3" rx="var(--r-input)" fill="var(--logo-mark)" />
      <rect x="12" y="15.5" width="8" height="1" rx="var(--r-input)" fill="var(--logo-ink)" />
      <rect x="12" y="20" width="5" height="2" rx="var(--r-input)" fill="var(--logo-line)" />
    </svg>
  );
}
