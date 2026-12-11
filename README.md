# Aluetoo — migration Vite + React

## Démarrage

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## État de la migration

Cette branche met en place Vite + React et conserve temporairement l'ancienne interface dans `public/legacy/index.html`, chargée par le composant React `LegacyApp`. Cette passerelle permet de vérifier le build sans casser immédiatement l'authentification, les conversations et les appels backend.

**La conversion complète en composants React reste à faire.** Il faudra extraire progressivement les écrans, formulaires, navigation et logique métier de l'ancien document, puis migrer les appels Supabase vers une API serveur.

## Protection

- Source maps désactivées en production.
- JavaScript et CSS minifiés.
- Noms de fichiers générés avec hash.
- Appels `console` et instructions `debugger` supprimés du build.
- Les modules CSS utilisent des noms générés.
- Les variables `VITE_*` sont publiques après compilation : elles ne doivent contenir aucun secret.
- Toute clé privée et toute opération privilégiée doivent rester dans le backend.
- Le code exécuté dans le navigateur reste inspectable, même minifié.

Le build produit le dossier `dist/`.

## Migration status

The Vite + React shell is in place. The existing Aluetoo interface is currently
kept in `public/legacy/` and loaded through a compatibility iframe so its
existing authentication and chat flows are not silently broken during the
migration. Its CSS and JavaScript are separated into `legacy.css` and
`legacy.js`.

This is an intermediate migration state, not a completed React rewrite.
The legacy UI still needs to be progressively replaced with React components.
A GitHub Actions workflow builds the Vite project on pushes to this branch.
