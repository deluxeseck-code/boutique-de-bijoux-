import { useEffect, useRef } from 'react';
import { brand, formatPrice } from '../data/brand';
import { IconClose } from './Icons';

export type InfoTopic = 'livraison' | 'retours' | 'tailles' | 'entretien' | 'mentions' | 'contact';

const TITLES: Record<InfoTopic, string> = {
  livraison: 'Livraison',
  retours: 'Échanges & retours',
  tailles: 'Guide des tailles',
  entretien: 'Entretien de vos bijoux',
  mentions: 'Mentions légales',
  contact: 'Nous contacter',
};

function Content({ topic }: { topic: InfoTopic }) {
  switch (topic) {
    case 'livraison':
      return (
        <>
          <p>Nous livrons partout au {brand.country}. Le paiement se fait à la commande par Wave ou Orange Money, ou en espèces à la livraison à {brand.city}.</p>
          <table className="info-table">
            <tbody>
              {brand.delivery.map((d) => (
                <tr key={d.zone}>
                  <th>{d.zone}</th>
                  <td>{d.delay}</td>
                  <td>{formatPrice(d.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>Livraison offerte dès {formatPrice(brand.freeShippingFrom)} d’achat.</p>
        </>
      );
    case 'retours':
      return (
        <>
          <p>Vous disposez de 7 jours après réception pour échanger un bijou qui ne vous convient pas, à condition qu’il n’ait pas été porté et qu’il soit retourné dans son écrin d’origine.</p>
          <p>Pour des raisons d’hygiène, les boucles d’oreilles ne sont ni reprises ni échangées.</p>
          <p>Contactez-nous sur WhatsApp avec votre numéro de commande : nous organisons l’échange avec vous.</p>
        </>
      );
    case 'tailles':
      return (
        <>
          <p>Mesurez le tour intérieur d’une bague que vous portez déjà, ou le tour de votre doigt avec un fil.</p>
          <table className="info-table">
            <thead>
              <tr><th>Taille</th><td>Tour de doigt</td><td>Diamètre</td></tr>
            </thead>
            <tbody>
              {[['50', '50 mm', '15,9 mm'], ['52', '52 mm', '16,5 mm'], ['54', '54 mm', '17,2 mm'], ['56', '56 mm', '17,8 mm'], ['58', '58 mm', '18,5 mm']].map((r) => (
                <tr key={r[0]}><th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>
              ))}
            </tbody>
          </table>
          <p>Entre deux tailles ? Choisissez la plus grande, ou demandez conseil sur WhatsApp.</p>
        </>
      );
    case 'entretien':
      return (
        <>
          <p>Nos bijoux en acier doré résistent à l’eau. Pour préserver leur éclat le plus longtemps possible :</p>
          <ul>
            <li>appliquez parfum, crème et laque avant de mettre vos bijoux ;</li>
            <li>essuyez-les avec un chiffon doux après les avoir portés ;</li>
            <li>rangez-les séparément dans leur écrin, à l’abri de l’humidité.</li>
          </ul>
        </>
      );
    case 'mentions':
      return (
        <>
          <p><strong>{brand.name}</strong>, boutique en ligne hébergée sur boutiq.sn, {brand.city}, {brand.country}.</p>
          <p>Les informations légales (raison sociale, NINEA, RCCM, adresse) seront complétées avec celles du client.</p>
          <p>Démo conceptuelle : les photographies proviennent d’Unsplash et seront remplacées par les visuels de la boutique. Aucune donnée personnelle n’est collectée sur cette démonstration.</p>
        </>
      );
    case 'contact':
      return (
        <>
          <p>Une question sur un bijou, une taille ou une commande ? Nous vous répondons sur WhatsApp.</p>
          <ul className="info-list">
            <li><span>WhatsApp</span>{brand.phoneDisplay}</li>
            <li><span>E-mail</span>{brand.email}</li>
            <li><span>Horaires</span>{brand.hours}</li>
            <li><span>Ville</span>{brand.city}, {brand.country}</li>
          </ul>
        </>
      );
  }
}

export function InfoDialog({ topic, onClose }: { topic: InfoTopic | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (topic && !d.open) d.showModal();
    if (!topic && d.open) d.close();
  }, [topic]);

  return (
    <dialog
      ref={ref}
      className="info-dialog"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="info-title"
    >
      {topic && (
        <div className="info-dialog__inner">
          <div className="info-dialog__head">
            <h2 id="info-title">{TITLES[topic]}</h2>
            <button className="icon-btn" onClick={onClose} aria-label="Fermer">
              <IconClose />
            </button>
          </div>
          <div className="info-dialog__body">
            <Content topic={topic} />
          </div>
        </div>
      )}
    </dialog>
  );
}
