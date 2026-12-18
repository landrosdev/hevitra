# Hevitra Web : contexte du projet

## But

Interface française d'Hevitra, un assistant documentaire de démonstration (projet de portfolio, non commercial).
Le visiteur choisit un document d'exemple ou envoie un PDF, pose une question, et lit une réponse
avec les passages sources surlignés. Ce dépôt est le frontend. Le backend est un projet séparé (`hevitra-api`).

## Stack

- Next.js + React + TypeScript
- Tailwind CSS
- Hébergement : Vercel
- API : variable `NEXT_PUBLIC_API_URL` (backend local sur `http://localhost:7860`)

## Écrans et composants

- Accueil : présentation française, étapes, limites PDF, boutons d'entrée et liens publics
- `/app` : placeholder pour le choix du document, l'envoi du PDF, le chat et les sources (étape suivante)
- `HealthPing` : appel discret à `/health` au chargement ; l'accueil reste utilisable même si le serveur ne répond pas

## Comportement API

- Les appels partent du navigateur directement vers l'API ; aucune route Next.js intermédiaire ne relaie les PDF
- Tous les appels API sont centralisés et typés dans `lib/api.ts`
- Routes : `GET /health`, `POST /sessions`, `GET /sessions/current`, `GET /documents`, `POST /documents`, `POST /questions`
- L'identifiant de session est conservé dans `localStorage`, avec accès protégé par `try/catch`, et transmis dans `X-Session-Id`
- Si l'API indique qu'une session est expirée, une nouvelle session est créée et la requête est rejouée une seule fois
- Les erreurs publiques suivent `{ status, message, code }` avec des messages français
- Les délais sont de 45 secondes pour une question et 60 secondes pour un envoi
- Ne jamais journaliser le contenu des documents ni les questions
- Le contrat extrait du dépôt API est conservé dans `docs/contrat-api.md`

## Limites affichées

Les limites visibles sont 15 pages et 4 Mo. Leurs constantes sont dans `lib/config.ts` et doivent rester alignées avec le backend.

## Confidentialité et liens

- Mention visible : « N'envoyez pas de documents confidentiels. »
- La démonstration est non commerciale ; aucune disponibilité, précision ou confidentialité supplémentaire n'est promise
- Les liens GitHub et portfolio de remplacement sont dans `lib/config.ts`

## Règle importante : variables CSS

Ne jamais écrire de couleur ni de border-radius en dur dans les composants ou styles.
Tout passe par les variables du fichier global (`app/globals.css`), pour qu'un changement de variable se répercute partout.
Tailwind lit ces variables.

Le surlignage jaune des sources est l'élément mémorable de l'interface (comme un surligneur sur une page).
Le reste reste calme.

## Palette (variables du fichier global)

```css
:root {
  /* Fonds et textes */
  --bg: #f4f5fa;
  --surface: #ffffff;
  --ink: #161a33;
  --muted: #5b6280;
  --line: #d9dceb;

  /* Couleur principale : bleu encre */
  --primary: #3f4bd8;
  --on-primary: #ffffff;

  /* Surlignage des passages cités */
  --highlight: #ffe27a;
  --on-highlight: #161a33;

  /* États */
  --danger: #c2362f;
  --success: #1f8a5b;
  --focus: #3f4bd8;

  /* Rayons */
  --r-input: 8px;
  --r-card: 12px;
  --r-chip: 999px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f1224;
    --surface: #181c36;
    --ink: #eceefa;
    --muted: #a3a9c9;
    --line: #2b3158;
    --primary: #8c97ff;
    --on-primary: #0f1224;
    --highlight: #e8c547;
    --on-highlight: #0f1224;
    --danger: #ff7a72;
    --success: #5fd39a;
    --focus: #8c97ff;
  }
}
```

## Utilisation des couleurs

- Fond de page : `--bg`, cartes et zones : `--surface` avec bordure `--line`
- Texte : `--ink`, texte secondaire : `--muted`
- Bouton principal : `--primary` avec texte `--on-primary`
- Passages sources : fond `--highlight`, texte `--on-highlight`
- Erreurs : `--danger`, confirmations : `--success`
- Focus clavier visible avec `--focus`

## Qualité minimale

- Responsive, pensé d'abord pour le téléphone
- Contraste lisible en clair et en sombre
- Focus clavier visible, animations réduites si demandé par le système
- Texte des boutons : verbe d'action clair (« Envoyer le PDF », « Poser la question »)

## Règles de code

- Commentaires courts en français : une seule ligne en `/* texte */`
- Pas de lignes décoratives dans les commentaires
- Aucun appel à l'API en dehors de `lib/api.ts`
- Charger les variables de configuration depuis `lib/config.ts`
