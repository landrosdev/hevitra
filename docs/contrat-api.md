## Contrat d'API

Écrit à partir du code source et vérifié en exécutant les routes (`GET /health`, `GET /sessions/current` sans en-tête, avec un UUID mal formé et avec un UUID inconnu). Les exemples de corps de réponse sont exacts pour `/health` (mesuré lors de l'exécution) et représentatifs pour les autres routes (valeurs dynamiques comme `sessionId`, `uptime`, `timestamp` ou `expiresAt` varient d'un appel à l'autre). Les exemples complets et testables (`curl.exe` et PowerShell `Invoke-RestMethod`) se trouvent dans `docs/`.

### En-têtes

| En-tête | Routes | Rôle |
|---|---|---|
| `X-Session-Id` | toutes sauf `GET /health` et `POST /sessions` | UUID de session renvoyé par `POST /sessions` |
| `Content-Type: application/json` | `POST /questions` | corps JSON |
| `Content-Type: multipart/form-data` | `POST /documents` | envoi de fichier, champ `file` |

### Limites (nom de la constante ou de la variable)

| Limite | Valeur | Défini dans |
|---|---|---|
| Questions par session | `MAX_QUESTIONS_PER_SESSION` (défaut `10`) | `src/config/env.schema.ts`, `.env.example` |
| TTL de session | 24 h | `SESSION_TTL_SQL` / `SESSION_TTL_MS`, `src/sessions/session.types.ts` |
| Créations de session par IP | `SESSION_CREATE_LIMIT = 5` par fenêtre glissante de `SESSION_CREATE_WINDOW_MS = 15 min` | `src/sessions/session.types.ts` |
| Envois de PDF par IP | `DOCUMENT_UPLOAD_LIMIT = 5` par fenêtre glissante de `DOCUMENT_UPLOAD_WINDOW_MS = 15 min` | `src/documents/document.types.ts` |
| Documents par session | `MAX_DOCUMENTS_PER_SESSION = 3` | `src/documents/document.types.ts` |
| Taille PDF | `MAX_PDF_MB` (défaut `4` Mo) | `src/config/env.schema.ts` |
| Pages PDF | `MAX_PDF_PAGES` (défaut `15`) | `src/config/env.schema.ts` |
| Seuil « scanné » | `MIN_DOCUMENT_CHARS = 100` caractères au total | `src/documents/document.types.ts` |
| Longueur de question | `MAX_QUESTION_CHARS = 500` caractères (au moins 1 après trim) | `src/questions/question.types.ts` |
| Plafond LLM quotidien | `MAX_LLM_CALLS_PER_DAY` (défaut `40` appels HTTP réels, compteur en base) | `src/config/env.schema.ts` |
| Délai d'extraction PDF | `EXTRACTION_TIMEOUT_MS = 20 s` | `src/documents/pdf/pdf-extractor.ts` |

---

### GET /health

Indique que l'API répond.

- **Méthode / chemin** : `GET /health`
- **En-têtes** : aucun
- **Corps de requête** : aucun
- **Réponse réussie (200)** :
  ```json
  {
    "status": "ok",
    "uptime": 39,
    "timestamp": "2026-12-18T17:54:30.697Z"
  }
  ```
  (`uptime` en secondes, `timestamp` au format ISO : valeurs mesurées lors de l'exécution.)
- **Erreurs** : aucune documentée (500 `INTERNAL_ERROR` en cas d'erreur interne).

---

### POST /sessions

Crée une session et renvoie son état initial.

- **Méthode / chemin** : `POST /sessions`
- **En-têtes** : aucun (`X-Session-Id` non requis)
- **Corps de requête** : aucun
- **Réponse réussie (201)** :
  ```json
  {
    "sessionId": "beedc4d6-75fb-435b-bfb0-ef1f65350078",
    "remainingQuestions": 10,
    "expiresAt": "2026-12-19T17:54:30.000Z"
  }
  ```
- **Erreurs** :

  | Statut | Code | Message exact | Cause |
  |---|---|---|---|
  | 429 | `IP_RATE_LIMIT_SESSION_CREATE` | `Trop de créations de sessions depuis cette IP, réessaie dans un instant` | Plus de `SESSION_CREATE_LIMIT` (5) créations depuis cette IP dans la fenêtre glissante de `SESSION_CREATE_WINDOW_MS` (15 min). Header `Retry-After` présent. |

---

### GET /sessions/current

Renvoie l'état de la session de l'en-tête `X-Session-Id`.

- **Méthode / chemin** : `GET /sessions/current`
- **En-têtes** : `X-Session-Id` (obligatoire)
- **Corps de requête** : aucun
- **Réponse réussie (200)** :
  ```json
  {
    "sessionId": "beedc4d6-75fb-435b-bfb0-ef1f65350078",
    "remainingQuestions": 10,
    "expiresAt": "2026-12-19T17:54:30.000Z"
  }
  ```
- **Erreurs** :

  | Statut | Code | Message exact | Cause |
  |---|---|---|---|
  | 401 | `SESSION_MISSING` | `En-tête X-Session-Id manquant : crée une session avec POST /sessions` | En-tête absent |
  | 401 | `SESSION_INVALID` | `Session inconnue ou expirée (plus de 24 h) : crée une nouvelle session` | `X-Session-Id` n'est pas un UUID |
  | 401 | `SESSION_NOT_FOUND` | `Session inconnue ou expirée (plus de 24 h) : crée une nouvelle session` | UUID valide mais aucune session correspondante |
  | 401 | `SESSION_EXPIRED` | `Session inconnue ou expirée (plus de 24 h) : crée une nouvelle session` | Session de plus de 24 h (`SESSION_TTL`, `session.types.ts`) |

---

### GET /documents

Liste les documents d'exemple partagés et les documents de la session (jamais ceux d'une autre session).

- **Méthode / chemin** : `GET /documents`
- **En-têtes** : `X-Session-Id` (obligatoire)
- **Corps de requête** : aucun
- **Réponse réussie (200)** :
  ```json
  [
    {
      "id": "11111111-1111-4111-8111-111111111111",
      "title": "Guide de la photosynthèse",
      "isExample": true,
      "pageCount": null,
      "createdAt": "2026-12-18T17:00:00.000Z"
    },
    {
      "id": "22222222-2222-4222-8222-222222222222",
      "title": "Rapport été 2026",
      "isExample": false,
      "pageCount": 3,
      "createdAt": "2026-12-18T17:30:00.000Z"
    }
  ]
  ```
- **Erreurs** : mêmes 401 que `GET /sessions/current` (`SESSION_MISSING`, `SESSION_INVALID`, `SESSION_NOT_FOUND`, `SESSION_EXPIRED`).

---

### POST /documents

Envoie un PDF (multipart, champ `file`). Le fichier est traité en mémoire puis jeté ; seul le texte découpé et ses embeddings sont stockés.

- **Méthode / chemin** : `POST /documents`
- **En-têtes** : `X-Session-Id` (obligatoire)
- **Corps de requête** : `multipart/form-data`, champ `file` contenant le PDF
- **Réponse réussie (201)** :
  ```json
  {
    "id": "33333333-3333-4333-8333-333333333333",
    "title": "Rapport été 2026",
    "isExample": false,
    "pageCount": 3,
    "createdAt": "2026-12-18T17:35:00.000Z",
    "chunkCount": 12
  }
  ```
- **Erreurs** :

  | Statut | Code | Message exact | Cause |
  |---|---|---|---|
  | 401 | `SESSION_MISSING` / `SESSION_INVALID` / `SESSION_NOT_FOUND` / `SESSION_EXPIRED` | comme `GET /sessions/current` | session absente, mal formée, inconnue ou expirée |
  | 429 | `IP_RATE_LIMIT_DOCUMENT_UPLOAD` | `Trop d'envois de PDF depuis cette IP, réessaie dans un instant` | Plus de `DOCUMENT_UPLOAD_LIMIT` (5) envois depuis cette IP dans `DOCUMENT_UPLOAD_WINDOW_MS` (15 min). Header `Retry-After` présent. |
  | 400 | `FILE_MISSING` | `Aucun fichier reçu : envoie le PDF dans le champ "file"` | Aucun fichier ou champ `file` vide |
  | 413 | `FILE_TOO_LARGE` | `Fichier trop volumineux : le maximum est de 4 Mo` | `buffer.length > MAX_PDF_MB` (défaut 4, `env.schema.ts`) |
  | 415 | `FILE_NOT_PDF` | `Le fichier n'est pas un PDF` | Signature `%PDF-` absente du contenu (`isPdf`, `pdf-text.ts`) |
  | 403 | `SESSION_DOCUMENT_LIMIT` | `Limite de 3 documents par session atteinte` | Déjà `MAX_DOCUMENTS_PER_SESSION` (3) documents dans la session (`document.types.ts`) |
  | 422 | `PDF_TOO_MANY_PAGES` | `Le PDF a 11 pages : le maximum est de 10 pages` | Plus de `MAX_PDF_PAGES` pages (détection dans le worker d'extraction, `EXTRACTION_TIMEOUT_MS = 20 s` en `pdf-extractor.ts`) |
  | 422 | `PDF_NO_TEXT` | `Ce PDF ne contient pas de texte lisible (PDF scanné ?) : la reconnaissance d'images (OCR) n'est pas prise en charge` | Moins de `MIN_DOCUMENT_CHARS` (100) caractères extraits (`document.types.ts`) |
  | 422 | `PDF_UNREADABLE` | `PDF illisible ou corrompu` (ou `Extraction du PDF trop longue : le fichier est peut-être corrompu`) | Échec du worker d'extraction ou timeout |

---

### POST /questions

Pose une question sur un document et renvoie la réponse avec ses sources.

- **Méthode / chemin** : `POST /questions`
- **En-têtes** : `X-Session-Id` (obligatoire), `Content-Type: application/json`
- **Corps de requête** :
  ```json
  {
    "documentId": "11111111-1111-4111-8111-111111111111",
    "question": "Où se déroule la photosynthèse dans les feuilles ?"
  }
  ```
  (`documentId` UUID valide ; `question` de 1 à `MAX_QUESTION_CHARS` (500) caractères après trim, validé par Zod via `StandardSchemaValidationPipe`, `question.types.ts`)
- **Réponse réussie (201)** :
  ```json
  {
    "answer": "La photosynthèse se déroule principalement dans les chloroplastes des feuilles [1].",
    "sources": [
      { "number": 1, "page": 1, "excerpt": "...photosynthèse..." }
    ],
    "remainingQuestions": 2
  }
  ```
- **Erreurs** :

  | Statut | Code | Message exact | Cause |
  |---|---|---|---|
  | 401 | `SESSION_MISSING` / `SESSION_INVALID` / `SESSION_NOT_FOUND` / `SESSION_EXPIRED` | comme `GET /sessions/current` | session absente, mal formée, inconnue ou expirée |
  | 400 | `QUESTION_EMPTY` | `La question ne peut pas être vide` | question vide après trim |
  | 400 | `QUESTION_TOO_LONG` | `La question ne doit pas dépasser 500 caractères` | `question` > `MAX_QUESTION_CHARS` (500) |
  | 400 | `DOCUMENT_INVALID` | `Identifiant de document invalide` | `documentId` n'est pas un UUID |
  | 404 | `DOCUMENT_NOT_FOUND` | `Document introuvable` | le document n'existe pas (`retrieval.service.ts`) |
  | 403 | `DOCUMENT_FORBIDDEN` | `Accès refusé à ce document` | le document appartient à une autre session et n'est pas un exemple |
  | 429 | `SESSION_QUESTION_LIMIT` | `Limite de 10 questions atteinte pour cette session` | `consumeQuestion` a refusé : `MAX_QUESTIONS_PER_SESSION` atteint (`sessions.service.ts`) |
  | 429 | `DAILY_LLM_LIMIT` | `Limite quotidienne de la démo atteinte` | `MAX_LLM_CALLS_PER_DAY` atteint pour le jour UTC (compteur `daily_llm_usage` en base, `llm-quota.service.ts`) |
  | 503 | `LLM_UNAVAILABLE` | `Service de génération temporairement indisponible` | fournisseur de réponse indisponible (timeout, réseau, 5xx après secours, réponse vide, délai global de 30 s dépassé) |
  | 429 | `LLM_RATE_LIMITED` | `Service de réponse temporairement saturé, réessaie dans un instant` | fournisseur saturé (HTTP 429) |

  Toute autre erreur renvoie 500 `INTERNAL_ERROR` / `Erreur interne du serveur` sans détail interne.

---

### Codes d'erreur stables (résumé)

Chaque code est une chaîne en MAJUSCULES, en anglais, stable : le client peut s'y fier quelle que soit l'évolution du message. Ils sont produits par des exceptions typées (`src/http/errors.ts`) dans le filtre global (`src/http/http-error.filter.ts`), sans comparaison de messages.

| Code | Statut | Cause |
|---|---|---|
| `SESSION_MISSING` | 401 | en-tête `X-Session-Id` manquant |
| `SESSION_INVALID` | 401 | `X-Session-Id` mal formé (pas un UUID) |
| `SESSION_NOT_FOUND` | 401 | UUID valide mais aucune session |
| `SESSION_EXPIRED` | 401 | session de plus de 24 h |
| `SESSION_QUESTION_LIMIT` | 429 | plafond de questions de la session (`MAX_QUESTIONS_PER_SESSION`) |
| `DAILY_LLM_LIMIT` | 429 | plafond quotidien de la démo (`MAX_LLM_CALLS_PER_DAY`) |
| `IP_RATE_LIMIT_SESSION_CREATE` | 429 | trop de créations de sessions par IP (`SESSION_CREATE_LIMIT` / `SESSION_CREATE_WINDOW_MS`) |
| `IP_RATE_LIMIT_DOCUMENT_UPLOAD` | 429 | trop d'envois de PDF par IP (`DOCUMENT_UPLOAD_LIMIT` / `DOCUMENT_UPLOAD_WINDOW_MS`) |
| `FILE_MISSING` | 400 | fichier absent |
| `FILE_TOO_LARGE` | 413 | fichier trop gros (`MAX_PDF_MB`) |
| `FILE_NOT_PDF` | 415 | fichier non PDF |
| `SESSION_DOCUMENT_LIMIT` | 403 | trop de documents dans la session (`MAX_DOCUMENTS_PER_SESSION`) |
| `PDF_TOO_MANY_PAGES` | 422 | trop de pages (`MAX_PDF_PAGES`) |
| `PDF_NO_TEXT` | 422 | PDF sans texte / scanné (`MIN_DOCUMENT_CHARS`) |
| `PDF_UNREADABLE` | 422 | PDF illisible, corrompu ou extraction trop longue |
| `QUESTION_EMPTY` | 400 | question vide |
| `QUESTION_TOO_LONG` | 400 | question trop longue (`MAX_QUESTION_CHARS`) |
| `DOCUMENT_INVALID` | 400 | identifiant de document invalide |
| `DOCUMENT_NOT_FOUND` | 404 | document introuvable |
| `DOCUMENT_FORBIDDEN` | 403 | document non autorisé pour cette session |
| `LLM_UNAVAILABLE` | 503 | fournisseur de réponse indisponible |
| `LLM_RATE_LIMITED` | 429 | fournisseur de réponse saturé |
| `INTERNAL_ERROR` | 500 | erreur interne générique |
