/* Ces limites doivent rester alignées avec le backend. */
export const PDF_LIMITS = {
  maxPages: 15,
  maxSizeBytes: 4 * 1024 * 1024,
  maxSizeLabel: "4 Mo",
} as const;

/* Cette limite doit rester alignée avec MAX_DOCUMENTS_PER_SESSION côté backend. */
export const MAX_SESSION_DOCUMENTS = 3;

/* Remplacer ces liens par les profils publics du projet. */
export const EXTERNAL_LINKS = {
  github: "https://github.com/landrosdev?tab=repositories",
  portfolio: "https://landrosse.is-a.dev/",
} as const;
