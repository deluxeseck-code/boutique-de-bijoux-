import { brand } from '../data/brand';
import { useNavigate } from '../hooks/useNavigate';
import { IconGift, IconShield, IconTruck } from './Icons';
import { Reveal } from './Reveal';

const PROMISES = [
  { icon: IconShield, title: 'Une tenue qui dure', text: 'Acier 316L et dorure à l’or fin : nos bijoux résistent à l’eau et ne noircissent pas.' },
  { icon: IconGift, title: 'L’écrin offert', text: 'Chaque commande est emballée à la main, prête à être offerte.' },
  { icon: IconTruck, title: 'Livré chez vous', text: `En 24 h à ${brand.city}, en 48 à 72 h partout au ${brand.country}.` },
];

export function Editorial() {
  const navigate = useNavigate();
  return (
    <section id="maison" className="editorial">
      <div className="editorial__grid container">
        <Reveal variant="mask" className="editorial__main">
          <img src="/images/editorial-femme.jpg" alt="Femme en chemise blanche portant un fin collier doré" loading="lazy" />
        </Reveal>

        <div className="editorial__text">
          <Reveal>
            <p className="eyebrow">La Maison · N° 01</p>
            <h2 className="display">
              Briller, <em>c’est un art</em> qui se transmet.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="editorial__lead dropcap">
              Au Sénégal, l’or accompagne chaque grand moment : un mariage, un baptême, une Tabaski. {brand.name} est née
              de cette tradition et du désir de la porter au quotidien, avec légèreté.
            </p>
            <p>
              Nous sélectionnons chaque pièce pour la qualité de sa dorure, le soin de ses finitions et la façon dont
              elle capte la lumière sur la peau. Des créations accessibles, pensées pour durer, à accumuler sans
              compter.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <blockquote className="editorial__quote">
              « Un bijou ne se porte pas seulement. Il se raconte. »
              <cite>{brand.shortName}</cite>
            </blockquote>
          </Reveal>
          <Reveal delay={260} className="editorial__aside">
            <img src="/images/editorial-portrait.jpg" alt="Femme portant une bague et un pendentif dorés" loading="lazy" />
            <button className="link-underline" onClick={() => navigate('boutique', 'parures')}>
              Découvrir les parures
            </button>
          </Reveal>
        </div>
      </div>

      <div className="promises container">
        {PROMISES.map((p, i) => (
          <Reveal key={p.title} delay={i * 100} className="promise">
            <p.icon width={26} height={26} />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
