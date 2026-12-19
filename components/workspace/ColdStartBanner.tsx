"use client";

type ColdStartBannerProps = {
  visible: boolean;
};

export default function ColdStartBanner({ visible }: ColdStartBannerProps) {
  if (!visible) return null;

  return (
    <p
      className="rounded-card border border-line bg-surface px-4 py-3 text-sm text-muted"
      role="status"
      aria-live="polite"
    >
      Démarrage du service, encore quelques secondes…
    </p>
  );
}
