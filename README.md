# Hevitra Web

Interface française de démonstration non commerciale pour interroger des documents et retrouver les passages sources des réponses.

## Démarrer en local

Le backend est dans le dépôt voisin `hevitra-api`. Préparez d’abord sa base de données et son fichier `.env` en suivant le README du backend et `hevitra-api/.env.example`. Pour le frontend local, configurez aussi `ALLOWED_ORIGIN=http://localhost:3000` dans le `.env` du backend, puis lancez-le :

```powershell
cd ..\hevitra-api
npm install
npm run migrate:up
npm run seed:examples
npm run start:dev
```

L’API locale écoute sur `http://localhost:7860`. Dans ce dépôt frontend, `.env.development` pointe déjà vers cette adresse. Lancez ensuite :

```powershell
cd ..\hevitra
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000). Next.js charge les variables dans cet ordre : `process.env`, `.env.development.local`, `.env.local`, `.env.development`, puis `.env`. Les premières sources définies ont priorité ; `.env.local` peut donc remplacer l’adresse de `.env.development`.

`NEXT_PUBLIC_API_URL` est intégré au bundle navigateur à la compilation. Utilisez `.env.development` pour le backend local, `.env` pour l’API de démonstration et `.env.example` comme modèle. Les liens GitHub et portfolio à personnaliser, ainsi que les limites d’envoi affichées, sont dans `lib/config.ts`.

## Vérifications

```powershell
npm test
npm run lint
npm run build
```

Les appels du navigateur vont directement vers l’API ; aucune route intermédiaire Next.js ne relaie les fichiers envoyés. Le détail des routes, de la session et des limites est dans [`docs/contrat-api.md`](./docs/contrat-api.md).
