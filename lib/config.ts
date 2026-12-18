/* Ces limites doivent rester alignées avec le backend. */
export const PDF_LIMITS = {
  maxPages: 15,
  maxSizeBytes: 4 * 1024 * 1024,
  maxSizeLabel: "4 Mo",
} as const;

/* Remplacer ces liens par les profils publics du projet. */
export const EXTERNAL_LINKS = {
  github: "https://github.com/landrosdev?tab=repositories",
  portfolio: "https://landrosse.is-a.dev/",
} as const;
