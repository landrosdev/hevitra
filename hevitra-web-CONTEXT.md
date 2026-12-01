# Hevitra Web : contexte du projet

## But
Interface d'Hevitra, un assistant documentaire de démonstration (projet de portfolio, non commercial).
Le visiteur choisit un document d'exemple ou envoie un PDF, pose une question, et lit une réponse
avec les passages sources surlignés. Ce dépôt est le frontend. Le backend est un projet séparé (`hevitra-api`).

## Stack
- Next.js + React + TypeScript
- Tailwind CSS
- Hébergement : Vercel
- API : variable `NEXT_PUBLIC_API_URL` (backend sur Hugging Face Spaces)

## Écrans et composants
Une seule page, en trois zones :
- `DocumentPicker` : documents d'exemple + les documents de la session
- `UploadBox` : envoi d'un PDF (taille et pages limitées, avertissement de confidentialité)
- `ChatPanel` : question, réponse, compteur de questions restantes
- `SourceList` : passages cités avec le numéro de page, surlignés
- `WakeScreen` : « Réveil du serveur, quelques secondes… » pendant que `/health` ne répond pas

## Comportement
- Au chargement : appeler `GET /health`, afficher `WakeScreen` tant que la réponse n'arrive pas
- Créer une session (`POST /sessions`) et garder son identifiant en mémoire
- Erreurs claires : limite atteinte, PDF trop gros, serveur indisponible (dire quoi faire)
- Avertissement visible : « N'envoyez pas de documents confidentiels. »
- Interface en français, prête pour d'autres langues

## Règle importante : variables CSS
Ne jamais écrire de couleur ni de border-radius en dur dans les fichiers.
Tout passe par les variables du fichier de styles global (`index.css`), pour qu'un changement
de variable se répercute partout. Tailwind lit ces variables.

Le surlignage jaune des sources est l'élément mémorable de l'interface (comme un surligneur sur une page).
Le reste reste calme.

## Palette (variables à copier dans index.css)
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
- Fond de page : `--bg`, cartes et zone de chat : `--surface` avec bordure `--line`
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
- Les appels à l'API sont centralisés dans `lib/api.ts`
