import { brand } from '../data/brand';
import { categories } from '../data/products';
import { useNavigate } from '../hooks/useNavigate';
import type { InfoTopic } from './InfoDialog';
import { Logo } from './Logo';

export function Footer({ onInfo }: { onInfo: (t: InfoTopic) => void }) {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>{brand.tagline}. Livraison partout au {brand.country}, commande et conseil sur WhatsApp.</p>
            <ul className="footer__socials">
              {brand.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer__col" aria-label="Boutique">
            <h3>Boutique</h3>
            <ul>
              <li><button onClick={() => navigate('nouveautes')}>Nouveautés</button></li>
              {categories.map((c) => (
                <li key={c.id}><button onClick={() => navigate('boutique', c.id)}>{c.name}</button></li>
              ))}
              <li><button onClick={() => navigate('best-sellers')}>Meilleures ventes</button></li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Aide">
            <h3>Aide</h3>
            <ul>
              <li><button onClick={() => onInfo('livraison')}>Livraison</button></li>
              <li><button onClick={() => onInfo('retours')}>Échanges & retours</button></li>
              <li><button onClick={() => onInfo('tailles')}>Guide des tailles</button></li>
              <li><button onClick={() => onInfo('entretien')}>Entretien</button></li>
              <li><button onClick={() => onInfo('contact')}>Contact</button></li>
            </ul>
          </nav>

          <div className="footer__col">
            <h3>Nous joindre</h3>
            <ul className="footer__contact">
              <li><span>WhatsApp</span>{brand.phoneDisplay}</li>
              <li><span>E-mail</span>{brand.email}</li>
              <li><span>Horaires</span>{brand.hours}</li>
              <li><span>Showroom</span>{brand.city}, {brand.country}</li>
            </ul>
          </div>
        </div>

        <div className="footer__pay">
          <span>Paiement sécurisé</span>
          <ul>
            {brand.payments.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div className="footer__bottom">
          <p>© {year} {brand.name}. Tous droits réservés.</p>
          <div>
            <button onClick={() => onInfo('mentions')}>Mentions légales</button>
            <button onClick={() => onInfo('retours')}>Conditions de vente</button>
            <button onClick={() => onInfo('mentions')}>Confidentialité</button>
          </div>
          <p className="footer__demo">Maquette de démonstration · Photos Unsplash, remplaçables par les visuels de la boutique</p>
        </div>
      </div>
      <div className="footer__wordmark" aria-hidden="true">
        <span>Bally</span> <em>Glamour</em>
      </div>
    </footer>
  );
}
