/**
 * Identité et coordonnées de la boutique.
 *
 * Tout ce qui est propre au client est réuni ici pour pouvoir être remplacé
 * en quelques minutes par les informations réelles de BALLY GLAMOUR.
 * Les valeurs marquées « À CONFIRMER » sont des hypothèses de démonstration :
 * la boutique ballyglamour.boutiq.sn était indisponible lors de l'analyse.
 */
export const brand = {
  name: 'BALLY GLAMOUR',
  shortName: 'Bally Glamour',
  monogram: 'BG',
  tagline: 'Bijoux dorés, pensés pour briller chaque jour',
  city: 'Dakar', // À CONFIRMER
  country: 'Sénégal',
  /** Numéro WhatsApp au format international sans « + » (ex. 221770000000).
   *  Laissé vide dans la démo : aucun message n'est réellement envoyé. */
  whatsapp: '', // À CONFIRMER
  phoneDisplay: '+221 XX XXX XX XX', // À CONFIRMER
  email: 'contact@ballyglamour.sn', // À CONFIRMER
  hours: 'Lun – Sam · 10h – 20h', // À CONFIRMER
  url: 'https://ballyglamour.boutiq.sn',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' }, // À CONFIRMER
    { label: 'TikTok', href: 'https://www.tiktok.com/' }, // À CONFIRMER
    { label: 'Facebook', href: 'https://www.facebook.com/' }, // À CONFIRMER
  ],
  delivery: [
    { zone: 'Dakar & banlieue', price: 1500, delay: '24 h' },
    { zone: 'Thiès, Mbour, Saly', price: 2500, delay: '24 – 48 h' },
    { zone: 'Autres régions', price: 3500, delay: '48 – 72 h' },
  ],
  freeShippingFrom: 50000,
  payments: ['Wave', 'Orange Money', 'Espèces à la livraison'],
} as const;

export type DeliveryZone = (typeof brand.delivery)[number];

export const formatPrice = (value: number) =>
  `${new Intl.NumberFormat('fr-FR').format(value).replace(/ | /g, ' ')} F CFA`;
