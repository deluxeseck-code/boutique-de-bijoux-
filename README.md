# BALLY GLAMOUR — démo de refonte

Maquette fonctionnelle de la future boutique en ligne de **BALLY GLAMOUR**, bijoutière qui vend sur
`ballyglamour.boutiq.sn` : bijoux dorés et montres pour femmes. La direction artistique est celle de la
joaillerie éditoriale : noir espresso, ivoire, champagne et or. Les titres sont en Bodoni Moda (didone de
magazine de mode), le texte en Jost.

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

Le dossier `dist/` est un site statique. Il est publié sur Vercel à partir de la branche `main`.

## Ce que contient la démo

### Simple à utiliser
- **Barre de navigation en bas de l'écran sur mobile** : Accueil, Boutique, Recherche, WhatsApp, Panier.
- **Raccourcis ronds façon « stories »** pour aller directement à chaque univers.
- **Méga-menu « Bijoux »** avec vignettes sur ordinateur, et menu mobile illustré.
- **Bouton WhatsApp** toujours visible (bouton flottant sur ordinateur).
- **Barre de filtres de la boutique** qui reste visible pendant le défilement.
- Commande en un clic sur WhatsApp, avec un message récapitulatif prêt à envoyer.

### Effets « waou »
- **Écran d'ouverture** : le logotype se dévoile, puis un rideau se lève.
- **Hero en diaporama façon stories** : trois campagnes (colliers, montres, parures), barres de progression, glissement au doigt, pause au survol.
- **Montre en direct** : ses aiguilles indiquent l'heure réelle de Dakar.
- **Configurateur de montre** : on choisit le cadran (champagne, nacre, noir, émeraude) et le bracelet (milanais, cuir caramel, cuir noir), et la montre change sous les yeux.
- **Titres dorés** traversés par un reflet de lumière.
- **Manifeste** dont les mots s'allument au défilement, avec de petites images insérées dans la phrase.
- **Reflet lumineux** sur les bijoux au survol des cartes produit.
- **Fiche produit** qui s'ouvre en cercle depuis le bijou cliqué.
- **Vignette du produit** qui s'envole jusqu'au panier.
- **Pièce phare** dont l'image s'ouvre jusqu'au plein écran.
- **Récit « La Maison »** en chapitres, défilement fluide, curseur personnalisé et grain photographique.

Toutes les animations sont désactivées si l'appareil est réglé pour réduire les animations.

### E-commerce
- Catalogue de 24 produits : colliers, bagues, bracelets, boucles d'oreilles, **montres**, parures.
- Recherche instantanée (insensible aux accents), filtres et tri.
- Fiche produit avec galerie et variantes (taille, finition, cadran, bracelet). Le visuel suit le cadran et le bracelet choisis.
- Panier conservé dans le navigateur : quantités, livraison par zone, seuil de livraison offerte, choix Wave, Orange Money ou espèces.

Aucun paiement en ligne n'est connecté et aucune donnée n'est envoyée : la newsletter et la commande sont simulées.

## À remplacer par les éléments réels du client

La boutique `ballyglamour.boutiq.sn` était indisponible lors de l'analyse. Tout ce qui est propre au
client est donc regroupé pour être remplacé rapidement :

| Élément | Fichier |
| --- | --- |
| Coordonnées, numéro WhatsApp, ville, réseaux sociaux, tarifs de livraison (marqués `À CONFIRMER`) | `src/data/brand.ts` |
| Catalogue : noms, prix, descriptions, variantes | `src/data/products.ts` |
| Photographies (Unsplash, licence libre) | `public/images/` |
| Visuels des montres (dessins SVG générés) | `public/images/montres/` |
| Logo (actuellement typographique) | `src/components/Logo.tsx` |

Dès que `brand.whatsapp` est renseigné (ex. `221770000000`), les boutons WhatsApp ouvrent directement la
conversation avec le message pré-rempli.

### Visuels des montres

Les montres sont dessinées en SVG (`src/components/watch/WatchArt.tsx`). Les visuels produits de
`public/images/montres/` sont générés par :

```bash
npm run render:watches
```

Les modèles sont décrits dans `src/data/watches.ts`. Quand le client fournira ses photos de montres, il
suffira de remplacer les chemins d'images dans `src/data/products.ts`.

## Stack

Vite 5, React 18 et TypeScript. Animations avec GSAP (ScrollTrigger) et Lenis (défilement fluide), styles
en CSS natif (`src/styles/`). Les polices sont auto-hébergées via `@fontsource-variable`. Le projet ne
contient ni base de données, ni clé API, ni variable d'environnement.
