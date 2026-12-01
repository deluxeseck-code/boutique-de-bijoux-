import { useState, type FormEvent } from 'react';
import { Reveal } from './Reveal';
import { IconArrow } from './Icons';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState('error');
      return;
    }
    // Démo : aucune donnée n'est envoyée. À brancher sur l'outil d'emailing du client.
    setState('done');
  };

  return (
    <section id="newsletter" className="newsletter">
      <div className="newsletter__grid container">
        <Reveal variant="mask" className="newsletter__visual">
          <picture>
            <source media="(max-width: 700px)" srcSet="/images/portrait-afro-sm.jpg" />
            <img src="/images/portrait-afro.jpg" alt="Portrait d’une femme, lumière douce" loading="lazy" />
          </picture>
        </Reveal>
        <div className="newsletter__content">
          <Reveal>
            <p className="eyebrow eyebrow--gold">Le Cercle Bally</p>
            <h2 className="display">
              Les nouveautés,
              <br />
              <em className="gold-text">en avant-première.</em>
            </h2>
            <p className="newsletter__lead">
              Recevez nos nouvelles collections avant tout le monde, des offres réservées aux membres et nos conseils
              pour accumuler vos bijoux.
            </p>
          </Reveal>
          <Reveal delay={140}>
            {state === 'done' ? (
              <p className="newsletter__done" role="status">
                Bienvenue dans le Cercle. Votre premier message arrive bientôt.
              </p>
            ) : (
              <form className="newsletter__form" onSubmit={submit} noValidate>
                <label htmlFor="nl-email" className="visually-hidden">
                  Adresse e-mail
                </label>
                <input
                  id="nl-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Votre adresse e-mail"
                  value={email}
                  aria-invalid={state === 'error'}
                  aria-describedby="nl-help"
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (state === 'error') setState('idle');
                  }}
                />
                <button type="submit" aria-label="S’inscrire">
                  <span>S’inscrire</span>
                  <IconArrow />
                </button>
                <p id="nl-help" className={`newsletter__help ${state === 'error' ? 'is-error' : ''}`}>
                  {state === 'error'
                    ? 'Merci d’indiquer une adresse e-mail valide.'
                    : 'Un e-mail par mois, pas plus. Désinscription en un clic.'}
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
