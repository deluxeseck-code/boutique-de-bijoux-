# BALLY GLAMOUR — démo de refonte

Maquette fonctionnelle de la future boutique en ligne de **BALLY GLAMOUR**, bijoutière vendant sur
`ballyglamour.boutiq.sn`. Direction artistique « luxe contemporain » : noir chocolat, champagne,
ivoire et doré subtil, typographies Cormorant Garamond et Manrope.

## Lancer la démo

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:5173 (accessible aussi depuis un téléphone sur le même réseau)
```

Version de production :

```bash
npm run build      # génère dist/
npm run preview    # http://localhost:4173
```

Le dossier `dist/` est un site statique : il se déploie tel quel sur Netlify, Vercel, Cloudflare Pages
ou n'importe quel hébergement.

## Ce que contient la démo

- **Header** fixe, transparent sur le hero, opaque au défilement, masqué en descente et réaffiché en remontée.
- **Menu mobile** plein écran avec accès direct aux catégories.
- **Hero** éditorial asymétrique avec un léger zoom d'entrée et une apparition progressive des textes.
- **Collections** : cinq cartes (colliers, bagues, bracelets, boucles d'oreilles, parures). Chaque carte filtre la boutique.
- **Boutique** : filtres par catégorie et par nouveautés, tri par prix, carte produit avec seconde photo au survol et ajout rapide.
- **Fiche produit** : galerie (flèches, miniatures, glisser au doigt sur mobile), variantes (taille, finition), quantité, détails et produits associés.
- **Recherche** instantanée, insensible aux accents.
- **Panier** : ajout, suppression, quantités, calcul du total, zone de livraison, seuil de livraison offerte et choix Wave, Orange Money ou espèces. Le panier est conservé dans le navigateur.
- **Commande sur WhatsApp** : un message récapitulatif est généré. C'est le mode de commande actuel de boutiq.sn.
- **Section éditoriale** « La Maison », **meilleures ventes** classées, **newsletter** avec validation, **footer** complet avec fenêtres Livraison, Retours, Guide des tailles, Entretien, Contact et Mentions légales.
- **Animations** légères (IntersectionObserver et CSS, aucune bibliothèque) et respect de `prefers-reduced-motion`.
- **Responsive** de 360 px à 1920 px, sans défilement horizontal.

Aucun paiement en ligne n'est connecté et aucune donnée n'est envoyée : la newsletter et la commande sont simulées.

## À remplacer par les éléments réels du client

La boutique `ballyglamour.boutiq.sn` était indisponible lors de l'analyse (« momentanément indisponible »).
Tout ce qui est propre au client est donc centralisé pour être remplacé rapidement :

| Élément | Fichier |
| --- | --- |
| Coordonnées, numéro WhatsApp, ville, réseaux sociaux, tarifs de livraison (marqués `À CONFIRMER`) | `src/data/brand.ts` |
| Catalogue : noms, prix, descriptions, variantes | `src/data/products.ts` |
| Photographies (actuellement Unsplash, licence libre) | `public/images/` |
| Logo (actuellement typographique) | `src/components/Logo.tsx` |

Dès que `brand.whatsapp` est renseigné (ex. `221770000000`), le bouton « Commander sur WhatsApp »
ouvre directement la conversation avec le message pré-rempli.

## Stack

Vite 5, React 18 et TypeScript, avec du CSS natif (`src/styles/global.css`). Les polices sont auto-hébergées
via `@fontsource`. Le projet ne contient ni base de données, ni clé API, ni variable d'environnement.
