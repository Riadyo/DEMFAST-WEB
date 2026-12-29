# Site DEMFAST

Site vitrine de DEMFAST (déménagement, Alger), en Next.js.

## Développement

```sh
npm install
npm run dev
```

Textes, coordonnées, formules, clients et album : `lib/content.ts`.

## Déploiement sur Vercel

1. Importer le dépôt sur vercel.com (Next.js est détecté, rien à configurer).
2. Dans Resend, vérifier le domaine `demfast-dz.com` et créer une clé API.
3. Ajouter les variables de `.env.example` dans Settings > Environment Variables, puis redéployer.
4. Ajouter le domaine `www.demfast-dz.com` dans Settings > Domains.

Sans `RESEND_API_KEY`, le formulaire affiche un message d'erreur avec le téléphone et l'email.
Les anciennes adresses (`about.html`, `services.html`, `contact.html`) sont redirigées.

## Docker

```sh
cp .env.example .env   # facultatif : active l'envoi des demandes de devis
docker compose up --build
```

Le site répond sur http://localhost:3000. Pour un autre port : `PORT=8080 docker compose up --build`.
