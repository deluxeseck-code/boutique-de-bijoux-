import { useEffect, useRef, useState } from 'react';
import { brand } from '../data/brand';
import { useNavigate } from '../hooks/useNavigate';
import { ScrollTrigger } from '../motion/smooth';
import { IconGift, IconShield, IconTruck } from './Icons';
import { Reveal } from './Reveal';

const CHAPTERS = [
  {
    kicker: 'Chapitre I',
    title: 'La sélection',
    text: `Au Sénégal, l’or accompagne chaque grand moment : un mariage, un baptême, une Tabaski. ${brand.name} est née de cette tradition, et du désir de la porter au quotidien, avec légèreté.`,
    image: '/images/portrait-motif.jpg',
    alt: 'Portrait d’une femme en chemisier imprimé, chaîne au cou',
  },
  {
    kicker: 'Chapitre II',
    title: 'La lumière',
    text: 'Nous choisissons chaque pièce pour la qualité de sa dorure et la manière dont elle capte la lumière sur la peau : acier 316L doré à l’or fin, qui résiste à l’eau et ne noircit pas.',
    image: '/images/hero-superpose.jpg',
    alt: 'Colliers dorés superposés sur une robe satinée',
  },
  {
    kicker: 'Chapitre III',
    title: 'L’écrin',
    text: 'Chaque commande est préparée à la main et glissée dans son écrin, prête à être offerte. Parce qu’un bijou ne se porte pas seulement : il se raconte.',
    image: '/images/p-ecrin.jpg',
    alt: 'Bagues dorées posées sur un écrin couleur champagne',
  },
];

const PROMISES = [
  { icon: IconShield, title: 'Une tenue qui dure', text: 'Acier 316L et dorure à l’or fin, résistants à l’eau.' },
  { icon: IconGift, title: 'L’écrin offert', text: 'Emballé à la main, prêt à offrir.' },
  { icon: IconTruck, title: 'Livré chez vous', text: `24 h à ${brand.city}, 48 à 72 h partout au ${brand.country}.` },
];

/** Récit en chapitres : l'image reste fixe et change au rythme du texte (ordinateur). */
export function Chapters() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const triggers = Array.from(el.querySelectorAll<HTMLElement>('.chapter')).map((node, i) =>
      ScrollTrigger.create({
        trigger: node,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section id="maison" ref={root} className="chapters">
      <div className="container chapters__head">
        <Reveal>
          <p className="eyebrow eyebrow--gold">La Maison</p>
          <h2 className="display">
            Briller, <em>c’est un art</em>
            <br />
            qui se transmet.
          </h2>
        </Reveal>
      </div>

      <div className="container chapters__grid">
        <div className="chapters__visual" aria-hidden="true">
          <div className="chapters__frame">
            {CHAPTERS.map((c, i) => (
              <img key={c.image} src={c.image} alt="" loading="lazy" className={i === active ? 'is-active' : ''} />
            ))}
            <span className="chapters__counter">
              0{active + 1} <i>/</i> 0{CHAPTERS.length}
            </span>
          </div>
        </div>

        <div className="chapters__list">
          {CHAPTERS.map((c, i) => (
            <article key={c.title} className={`chapter ${i === active ? 'is-active' : ''}`}>
              <img className="chapter__mobile-img" src={c.image.replace('.jpg', '-sm.jpg')} alt={c.alt} loading="lazy" />
              <p className="chapter__kicker">{c.kicker}</p>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {i === CHAPTERS.length - 1 && (
                <button className="link-underline link-underline--light" onClick={() => navigate('boutique', 'parures')}>
                  Découvrir les parures
                </button>
              )}
            </article>
          ))}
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
