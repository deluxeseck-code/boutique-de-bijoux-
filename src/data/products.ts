/**
 * Catalogue de démonstration.
 * Noms, prix et descriptions sont réalistes pour le marché sénégalais mais
 * restent des exemples : ils seront remplacés par le catalogue réel du client.
 * Photographies : Unsplash (licence libre), à remplacer par les photos de la boutique.
 */

import { goreeImage, signatureImage, watchFile } from './watches';

export type CategoryId = 'colliers' | 'bagues' | 'bracelets' | 'boucles' | 'montres' | 'parures';

export interface Category {
  id: CategoryId;
  name: string;
  caption: string;
  image: string;
}

export interface Variant {
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  compareAt?: number;
  images: string[];
  /** Position de recadrage CSS pour l'image principale. */
  focus?: string;
  variants?: Variant[];
  /** Visuel correspondant aux options choisies (montres configurables). */
  variantImage?: (opts: Record<string, string>) => string;
  isNew?: boolean;
  bestSeller?: boolean;
  short: string;
  description: string;
  details: string[];
}

const img = (name: string) => `/images/${name}.jpg`;

export const categories: Category[] = [
  { id: 'colliers', name: 'Colliers', caption: 'Chaînes fines & pendentifs', image: img('col-colliers') },
  { id: 'bagues', name: 'Bagues', caption: 'Joncs, pierres & solitaires', image: img('col-bagues') },
  { id: 'bracelets', name: 'Bracelets', caption: 'Gourmettes & joncs', image: img('col-bracelets') },
  { id: 'boucles', name: "Boucles d'oreilles", caption: 'Créoles & pendantes', image: img('portrait-creoles') },
  { id: 'montres', name: 'Montres', caption: 'Montres fines pour femmes', image: img('montre-main') },
  { id: 'parures', name: 'Parures', caption: 'Ensembles de cérémonie', image: img('col-parures') },
];

export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)?.name ?? id;

const FINISH: Variant = { name: 'Finition', options: ['Doré', 'Or rose'] };
const RING_SIZE: Variant = { name: 'Taille', options: ['50', '52', '54', '56', '58'] };
const STEEL = 'Acier inoxydable 316L, doré à l’or fin 18 carats';
const WATCH = 'Mouvement quartz japonais, verre minéral';
const WATCH_BOX = 'Livrée dans son écrin, garantie 1 an';
const CARE = 'Résiste à l’eau et ne noircit pas';
const GIFT = 'Livré dans son écrin BALLY GLAMOUR';

export const products: Product[] = [
  {
    id: 'collier-croissant',
    name: 'Collier Croissant de Lune',
    category: 'colliers',
    price: 18500,
    images: [img('p-croissant'), img('p-chaines-suspendues')],
    isNew: true,
    bestSeller: true,
    short: 'Double chaîne, pendentif croissant serti',
    description:
      'Deux chaînes superposées et un croissant de lune délicatement serti : un collier signature qui se porte seul ou accumulé, du bureau aux soirées.',
    details: [STEEL, 'Longueurs : 42 cm et 48 cm, réglables', CARE, GIFT],
  },
  {
    id: 'collier-perle',
    name: 'Collier Perle Solitaire',
    category: 'colliers',
    price: 14500,
    images: [img('p-perle'), img('p-perle-porte')],
    focus: '50% 35%',
    bestSeller: true,
    short: 'Chaîne fine, perle d’eau douce',
    description:
      'Une perle unique suspendue à une chaîne d’une grande finesse. Le bijou de tous les jours, discret et lumineux.',
    details: [STEEL, 'Perle d’eau douce 6 mm', 'Longueur : 45 cm, réglable', GIFT],
  },
  {
    id: 'collier-duo',
    name: 'Collier Duo Médaille',
    category: 'colliers',
    price: 21000,
    images: [img('p-duo'), img('p-chaines-lin')],
    focus: '50% 40%',
    variants: [FINISH],
    isNew: true,
    short: 'Médaille gravée & pierre de lune',
    description:
      'Une médaille finement gravée et une barrette en pierre de lune, réunies sur deux rangs pour un effet superposé sans effort.',
    details: [STEEL, 'Longueurs : 40 cm et 46 cm', CARE, GIFT],
  },
  {
    id: 'collier-coussin',
    name: 'Pendentif Éclat Coussin',
    category: 'colliers',
    price: 24500,
    images: [img('p-coussin'), img('p-coussin-2')],
    short: 'Pierre taillée coussin, entourage scintillant',
    description:
      'Une pierre centrale taille coussin entourée d’un halo de zircons : la lumière à chaque mouvement, pour les grandes occasions.',
    details: ['Argent 925 rhodié', 'Zircons de haute qualité', 'Chaîne vénitienne 45 cm', GIFT],
  },
  {
    id: 'pendentif-coeur',
    name: 'Pendentif Cœur Pavé',
    category: 'colliers',
    price: 16000,
    images: [img('p-coeur')],
    short: 'Cœur ajouré serti de zircons',
    description: 'Un cœur ajouré, entièrement pavé : le cadeau qui dit tout, sans un mot.',
    details: ['Argent 925 rhodié', 'Chaîne forçat 42 cm', GIFT],
  },
  {
    id: 'bague-pierres',
    name: 'Bague Champagne Cluster',
    category: 'bagues',
    price: 19500,
    images: [img('p-cluster'), img('p-empilees')],
    variants: [RING_SIZE],
    isNew: true,
    short: 'Grappe de pierres couleur champagne',
    description:
      'Une constellation de pierres couleur champagne montée sur un anneau doré. Une pièce forte, faite pour être remarquée.',
    details: [STEEL, 'Pierres de synthèse taillées', CARE, GIFT],
  },
  {
    id: 'bague-alliance',
    name: 'Jonc Alliance Poli Miroir',
    category: 'bagues',
    price: 12500,
    images: [img('p-alliances')],
    variants: [RING_SIZE],
    bestSeller: true,
    short: 'Anneau plat, finition miroir',
    description:
      'L’anneau essentiel : un jonc poli miroir, confortable au quotidien, qui se superpose à l’infini.',
    details: [STEEL, 'Largeur : 4 mm', CARE, GIFT],
  },
  {
    id: 'bague-trio',
    name: 'Bague Trio Cœur',
    category: 'bagues',
    price: 9500,
    compareAt: 12000,
    images: [img('p-trio-coeur')],
    focus: '50% 40%',
    variants: [RING_SIZE, FINISH],
    bestSeller: true,
    short: 'Trois motifs à porter ensemble ou seuls',
    description: 'Un cœur, un éclat, un nœud : trois fines bagues à accumuler selon l’humeur du jour.',
    details: [STEEL, 'Vendues par lot de trois', CARE, GIFT],
  },
  {
    id: 'bague-solitaire',
    name: 'Solitaire Halo',
    category: 'bagues',
    price: 27500,
    images: [img('p-solitaire'), img('p-rose')],
    variants: [RING_SIZE],
    short: 'Pierre centrale, double anneau ajouré',
    description:
      'Un solitaire entouré d’un halo de pierres, monté sur un anneau ajouré. La bague des promesses et des fiançailles.',
    details: ['Argent 925 rhodié', 'Zircon central 7 mm', GIFT],
  },
  {
    id: 'bracelet-gourmette',
    name: 'Gourmette Maille Forçat',
    category: 'bracelets',
    price: 16500,
    images: [img('p-gourmette')],
    bestSeller: true,
    short: 'Maille épaisse, fermoir mousqueton',
    description:
      'Une maille forçat généreuse et lumineuse, la pièce qui structure toutes les accumulations de bracelets.',
    details: [STEEL, 'Longueur : 18 cm + 3 cm de rallonge', CARE, GIFT],
  },
  {
    id: 'bracelet-arabesque',
    name: 'Jonc Arabesque',
    category: 'bracelets',
    price: 22000,
    images: [img('p-arabesque')],
    variants: [FINISH],
    isNew: true,
    short: 'Jonc ciselé, motifs entrelacés',
    description:
      'Des arabesques ciselées et serties sur tout le tour du poignet : un jonc d’inspiration orientale, élégant de jour comme de nuit.',
    details: [STEEL, 'Diamètre : 6 cm, ouverture à charnière', GIFT],
  },
  {
    id: 'bracelet-riviere',
    name: 'Bracelet Rivière',
    category: 'bracelets',
    price: 29500,
    images: [img('p-riviere'), img('p-riviere-nuit')],
    short: 'Ligne continue de zircons',
    description: 'Une ligne ininterrompue de pierres scintillantes. Le classique absolu de la haute joaillerie.',
    details: ['Argent 925 rhodié', 'Longueur : 17,5 cm', 'Fermoir de sécurité', GIFT],
  },
  {
    id: 'creoles-torsadees',
    name: 'Créoles Torsadées',
    category: 'boucles',
    price: 11500,
    images: [img('p-creoles-torsadees'), img('p-creoles-torsadees-2')],
    focus: '50% 60%',
    bestSeller: true,
    isNew: true,
    short: 'Anneaux torsadés, volume léger',
    description:
      'Des créoles torsadées au volume généreux mais d’une grande légèreté, qui captent la lumière à chaque mouvement.',
    details: [STEEL, 'Diamètre : 2,5 cm', 'Fermoir clip', CARE],
  },
  {
    id: 'boucles-fleur',
    name: 'Puces Fleur Dorée',
    category: 'boucles',
    price: 8500,
    images: [img('p-fleur')],
    short: 'Puces florales, pierre centrale',
    description: 'Des puces en forme de fleur, une pierre en leur cœur : la touche lumineuse du quotidien.',
    details: [STEEL, 'Diamètre : 1,2 cm', 'Fermoir poussette', GIFT],
  },
  {
    id: 'boucles-goutte',
    name: 'Pendantes Goutte Rosée',
    category: 'boucles',
    price: 17500,
    images: [img('p-goutte')],
    variants: [FINISH],
    short: 'Trois pierres en cascade',
    description:
      'Une cascade de trois pierres jusqu’à une goutte rosée. Pensées pour les mariages, baptêmes et soirées.',
    details: ['Laiton doré à l’or rose', 'Hauteur : 4 cm', GIFT],
  },
  {
    id: 'boucles-noeud',
    name: 'Créoles Nœud',
    category: 'boucles',
    price: 13000,
    images: [img('p-noeud')],
    focus: '50% 70%',
    short: 'Anneau noué, finition satinée',
    description: 'Un anneau noué d’un seul geste, à la fois graphique et doux. À porter seules, cheveux relevés.',
    details: [STEEL, 'Diamètre : 2 cm', CARE, GIFT],
  },
  {
    id: 'parure-teranga',
    name: 'Parure Teranga',
    category: 'parures',
    price: 45000,
    compareAt: 52000,
    images: [img('editorial-parure'), img('col-parures')],
    focus: '64% 55%',
    bestSeller: true,
    short: 'Collier plastron & boucles assorties',
    description:
      'Notre parure de cérémonie : un collier plastron finement ouvragé et ses boucles assorties, pour briller lors des Tabaski, mariages et baptêmes.',
    details: ['Laiton doré à l’or fin 22 carats', 'Pierres rouges de synthèse', 'Collier ajustable 40 – 46 cm', 'Livrée dans son coffret'],
  },
  {
    id: 'parure-joncs',
    name: 'Coffret Joncs Ciselés',
    category: 'parures',
    price: 34500,
    images: [img('col-parures'), img('p-ecrin')],
    focus: '50% 50%',
    isNew: true,
    short: 'Cinq joncs martelés à accumuler',
    description:
      'Cinq joncs martelés et ciselés, présentés en coffret : à offrir, ou à porter tous ensemble pour un poignet signature.',
    details: [STEEL, 'Diamètre : 6,2 cm', 'Coffret cadeau inclus'],
  },
  {
    id: 'montre-signature',
    name: 'Montre Signature Almadies',
    category: 'montres',
    price: 39000,
    images: [watchFile('signature-champagne-milanaise'), watchFile('signature-detail')],
    variants: [
      { name: 'Cadran', options: ['Champagne', 'Nacre', 'Noir', 'Émeraude'] },
      { name: 'Bracelet', options: ['Maille milanaise', 'Cuir caramel', 'Cuir noir'] },
    ],
    variantImage: signatureImage,
    isNew: true,
    bestSeller: true,
    short: 'Cadran soleillé 36 mm, à composer',
    description:
      'Notre montre signature : un boîtier doré poli, un cadran soleillé qui accroche la lumière et des index appliqués. Choisissez votre cadran et votre bracelet.',
    details: ['Boîtier acier doré à l’or fin, 36 mm', WATCH, 'Étanche 3 ATM', WATCH_BOX],
  },
  {
    id: 'montre-goree',
    name: 'Montre Gorée Rectangle',
    category: 'montres',
    price: 42000,
    images: [watchFile('goree-cuir-noir'), watchFile('goree-detail')],
    variants: [{ name: 'Bracelet', options: ['Cuir noir', 'Cuir caramel'] }],
    variantImage: goreeImage,
    isNew: true,
    short: 'Boîtier rectangulaire Art déco, cabochon bleu',
    description:
      'Un boîtier rectangulaire aux lignes Art déco, un cadran noir profond et une couronne ornée d’un cabochon bleu nuit. L’élégance intemporelle, au poignet.',
    details: ['Boîtier acier doré, 22 × 28 mm', WATCH, 'Bracelet cuir véritable', WATCH_BOX],
  },
  {
    id: 'montre-saly',
    name: 'Montre-bijou Saly',
    category: 'montres',
    price: 35000,
    images: [watchFile('saly'), watchFile('saly-detail')],
    short: 'Jonc doré, cadran nacré et strass',
    description:
      'Une montre qui se porte comme un bracelet : un jonc fin et rigide, un petit cadran en nacre irisée et des index en strass.',
    details: ['Boîtier acier doré, 26 mm', 'Cadran en nacre', WATCH, WATCH_BOX],
  },
  {
    id: 'montre-teranga',
    name: 'Montre Teranga Strass',
    category: 'montres',
    price: 49000,
    images: [watchFile('teranga'), watchFile('teranga-detail')],
    bestSeller: true,
    short: 'Bracelet maillons, index en strass',
    description:
      'Bracelet à maillons dorés et index sertis de strass : la montre des cérémonies, qui brille autant que vos bijoux.',
    details: ['Boîtier acier doré, 36 mm', 'Index en strass', WATCH, WATCH_BOX],
  },
  {
    id: 'montre-ngor',
    name: 'Montre Ngor Émeraude',
    category: 'montres',
    price: 45000,
    images: [watchFile('ngor'), watchFile('ngor-detail')],
    isNew: true,
    short: 'Cadran vert émeraude, maille milanaise',
    description:
      'Un cadran vert émeraude soleillé sur une maille milanaise dorée et souple : une couleur rare, pour une montre qui ne passe pas inaperçue.',
    details: ['Boîtier acier doré, 36 mm', WATCH, 'Maille milanaise ajustable', WATCH_BOX],
  },
  {
    id: 'montre-saint-louis',
    name: 'Montre Saint-Louis Rose',
    category: 'montres',
    price: 29000,
    compareAt: 34000,
    images: [watchFile('saint-louis'), watchFile('saint-louis-detail')],
    short: 'Petit cadran rose poudré, cuir caramel',
    description:
      'Un petit cadran rose poudré, un bracelet en cuir caramel : une montre douce et féminine, parfaite au quotidien.',
    details: ['Boîtier acier doré, 28 mm', WATCH, 'Bracelet cuir véritable', WATCH_BOX],
  },
];

export const bestSellers = products.filter((p) => p.bestSeller);

/** Image principale d'un produit, en tenant compte des options choisies. */
export const productImage = (p: Product, opts?: Record<string, string>) => (opts && p.variantImage ? p.variantImage(opts) : p.images[0]);
