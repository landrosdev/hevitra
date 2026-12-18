# Contrat d’API

Extrait des sections protocolaires de `hevitra-api-CONTEXT.md`, dans le dépôt `hevitra-api`.

## Routes

- `GET /health`
- `POST /sessions` (renvoie `sessionId`, `remainingQuestions`, `expiresAt` ; plafonné par IP)
- `GET /sessions/current` (état de la session de l'en-tête `X-Session-Id`)
- `GET /documents` (exemples + documents de la session, jamais ceux d'une autre ; en-tête `X-Session-Id`)
- `POST /documents` (PDF en multipart, champ `file` ; en-tête `X-Session-Id`)
- `POST /questions` (question, réponse, sources)

## Formats de données confirmés dans les types backend

- `GET /health` renvoie `{ status: "ok", uptime, timestamp }`.
- `POST /sessions` renvoie `{ sessionId, remainingQuestions, expiresAt }`.
- `GET /sessions/current` renvoie le même état de session.
- `GET /documents` renvoie une liste de `{ id, title, isExample, pageCount, createdAt }`.
- `POST /documents` renvoie ces champs avec `chunkCount`.
- `POST /questions` reçoit `{ documentId, question }` ; `documentId` doit être un UUID et `question` contient de 1 à 500 caractères après nettoyage.
- Une réponse à `/questions` renvoie `{ answer, sources, remainingQuestions }`. Chaque source contient `{ number, page, excerpt }`.

## Trajet d'une question

1. Valider (`documentId` UUID, `question` nettoyée de 1 à 500 caractères) et décompter la question de la session
2. Chercher les 4 à 5 morceaux les plus proches (`retrieval`) ; si aucun passage pertinent : réponse fixe « Je ne trouve pas cette information dans le document. » sans appeler le LLM (question tout de même décomptée pour protéger le CPU)
3. Vérifier le plafond global quotidien `MAX_LLM_CALLS_PER_DAY`
4. Trier les passages par page puis position et construire le prompt (passages isolés comme données, question en dernier)
5. Appeler le LLM actif (température 0.2) ; en cas d'échec, rendre la question à la session
6. Extraire les sources citées ([1], [2]… ou toutes celles fournies si aucune citation valide), enregistrer `questions` + `question_sources`, puis renvoyer `{ answer, sources, remainingQuestions }`

## Sessions

- En-tête : `X-Session-Id` (uuid renvoyé par `POST /sessions`), envoyé par le frontend à chaque requête
- `SessionGuard` : refuse en 401 si l'en-tête manque, est mal formé, ou si la session n'existe pas ou a plus de 24 h
- `SessionsService.consumeQuestion` : vérification de la limite et incrément en une seule instruction SQL (429 si limite atteinte)
- `SessionsService.refundQuestion` : rend la question si l'appel à Groq échoue
- Nettoyage : les sessions de plus de 24 h sont supprimées à chaque création de session (pas de tâche planifiée : le Space gratuit s'endort après 48 h sans visite)
- Plafond de créations par IP : 5 toutes les 15 min (constantes dans `session.types.ts`), fenêtre glissante **en base** (`ip_rate_limits`, une ligne par tentative, IP hachée HMAC + sel quotidien, jamais l'IP brute), comptage sérialisé par `pg_advisory_xact_lock` (compatible pooler Neon en mode transaction) ; `POST /documents` a son propre plafond (5 envois / 15 min / IP). IP réelle : sur Vercel, `x-vercel-forwarded-for` (en-tête écrit par la plateforme, première valeur) uniquement si la variable `VERCEL` est présente ; sinon `req.ip` (`trust proxy` = 1 dans `main.ts`) — jamais un `X-Forwarded-For` client hors plateforme

## Documents

- Validations dans l'ordre : fichier présent, taille ≤ `MAX_PDF_MB` (413), signature `%PDF-` lue dans le contenu (415), moins de 3 documents dans la session (403), pages ≤ `MAX_PDF_PAGES` (422, refus clair, jamais tronqué), texte présent (422 si PDF scanné : pas d'OCR)
- Fichier traité en mémoire (multer sans disque) puis jeté ; seuls le texte découpé et les embeddings vont en base
- Extraction : `unpdf` (basé sur pdf.js de Mozilla, maintenu), texte page par page, dans un worker thread tué au bout de 20 s, mémoire limitée à 512 Mo
- Nettoyage : mots coupés en fin de ligne recollés, espaces compactés, pages de moins de 20 caractères ignorées ; moins de 100 caractères au total = PDF scanné
- Découpage à l'intérieur de chaque page : 250 mots par morceau (≈ 410 tokens, sous la limite de 512 tokens du modèle), chevauchement de 35 mots (14 %) ; constantes dans `chunker.ts`
- Embeddings `passage` par lots de 8 ; écriture du document et de ses morceaux en une seule transaction, ligne de session verrouillée (plafond de 3 respecté même avec des envois simultanés)
- Titre = nom de fichier nettoyé (sans chemin, extension, caractères de contrôle ni balises, 120 caractères max) ; le contenu et le titre ne sont jamais journalisés, seulement les durées
- Pas de verrou « un seul PDF à la fois » : les envois simultanés sont acceptés ; la protection repose sur le plafond de 3 documents par session et le plafond d'envois par IP en base, avec extraction bornée par worker thread (20 s, 512 Mo)
- Exemples : `src/databases/seeds/examples/*.pdf` (contenu original écrit pour le projet), `npm run seed:examples` à lancer à la main, relançable sans doublon (titre déjà présent ignoré), `is_example = true`, pas de `session_id`

## Limites de sécurité

- PDF : `MAX_PDF_MB` (4 Mo par défaut) et `MAX_PDF_PAGES` (15 pages par défaut), 3 documents par session, 5 envois par IP toutes les 15 min (en base)
- Question : 500 caractères au maximum, jamais journalisée (ni réponse, ni passages)
- Nombre de questions limité par session + plafond global quotidien `MAX_LLM_CALLS_PER_DAY` **en base** (`daily_llm_usage`, une ligne par jour UTC, incrément atomique refusant au-delà du plafond, remise à zéro à minuit UTC)
- Clés (OpenRouter, Groq, base de données) uniquement dans les variables d'environnement, jamais dans le code
- CORS : `ALLOWED_ORIGIN` obligatoire (défaut temporaire `https://hevitra.vercel.app`, jamais `*`, barre finale retirée dans `main.ts`)

## Format des erreurs observé

L'API renvoie les erreurs HTTP sous la forme `{ statusCode, message }`. Elle ne fournit pas de champ `code` : le client web associe donc un code stable aux messages et statuts documentés ci-dessus. La session inconnue ou expirée renvoie `401`, les plafonds de questions et de requêtes `429`, un fichier trop gros `413` et un PDF trop long `422`.
