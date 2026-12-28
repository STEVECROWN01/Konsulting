import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import CountUp from './count-up';
import { useSceneProgress, mapRange } from './scene';

/**
 * « Repères chiffrés » — le tableau de bord du template Varrow, revu
 * selon les retours du 28/12 (soir) :
 *
 * — la section se BLOQUE à l'écran : le nom, le titre et la carte
 *   inclinée sont entièrement visibles d'emblée (tailles revues) ;
 * — le scroll REDRESSE simplement la carte (rotateX 13° → 0, rotation
 *   −2° → 0), de façon smooth et réversible ;
 * — une fois la carte droite, la BANDE de statistiques apparaît JUSTE
 *   EN DESSOUS, DEUX FOIS PLUS PETITE (taille et hauteur réduites de
 *   moitié) ; chaque colonne porte un petit trait vertical à sa gauche,
 *   AUCUNE séparation horizontale ;
 * — « +20 ans » sur UNE SEULE LIGNE, le « + » DEVANT le nombre, avec
 *   exactement le même style gras et la même taille d'écriture que
 *   « 2018 », « 6 » et « 250+ » ;
 * — PLUS D'ÉTOILE dans l'angle inférieur droit (supprimée, retour
 *   28/12 soir) ;
 * — chiffres mis à jour depuis lk-konsulting.com : plus de 250
 *   personnes formées en 2026.
 */

const STATS = [
  { count: 20, prefix: '+', unit: ' ans', label: 'D’expérience en management hôtelier.' },
  { value: '2018', label: 'Lancement de l’activité indépendante de formation.' },
  { value: '6', label: 'Domaines d’intervention, des formateurs à l’accompagnement VAE.' },
  { count: 250, suffix: '+', label: 'Personnes formées au cours de l’année 2026.' },
];

const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

const SERIES = {
  mois: [22, 30, 46, 58, 64, 50, 34, 26, 44, 66, 78, 88],
  annee: [40, 44, 52, 58, 60, 56, 48, 42, 50, 62, 72, 84],
};

export default function Dash() {
  const [period, setPeriod] = useState('annee');
  const [inView, setInView] = useState(false);
  const stageRef = useRef(null);
  const sceneRef = useRef(null);
  const p = useSceneProgress(sceneRef);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio > 0.25),
      { threshold: [0, 0.25, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const series = SERIES[period];

  /* Le scroll redresse la carte : inclinée à l'arrivée, droite ensuite. */
  const straight = mapRange(p, 0.08, 0.42, 0, 1);
  const rotX = 13 * (1 - straight);
  const rotZ = -2 * (1 - straight);

  /* Les statistiques apparaissent une fois la carte droite. */
  const statsO = mapRange(p, 0.46, 0.62, 0, 1);
  const statsY = 18 * (1 - statsO);

  return (
    <section className="dash" id="resultats" aria-label="Repères chiffrés">
      <div className="dash-scene" ref={sceneRef}>
        <div className="dash-stage" ref={stageRef}>
          <div className="container">
            <Reveal className="dash-head">
              <p className="kicker">Repères chiffrés</p>
              <h2 className="dash-title">
                Une expérience construite<br />
                sur le terrain, <em>enrichie par la transmission.</em>
              </h2>
            </Reveal>
          </div>

          <div className={`dash-cardwrap${inView ? ' is-in' : ''}`}>
            <div
              className="dash-card"
              role="img"
              aria-label="Aperçu de tableau de bord : plus de 250 personnes formées en 2026"
              style={{ transform: `rotateX(${rotX.toFixed(2)}deg) rotate(${rotZ.toFixed(2)}deg)` }}
            >
              <div className="dash-top">
                <p className="dash-eyebrow">Bilan pédagogique — Année 2026</p>
                <div className="dash-toggle" role="group" aria-label="Choix de la période">
                  <button type="button" className={period === 'mois' ? 'is-on' : undefined} onClick={() => setPeriod('mois')}>
                    Mois
                  </button>
                  <button type="button" className={period === 'annee' ? 'is-on' : undefined} onClick={() => setPeriod('annee')}>
                    Année
                  </button>
                </div>
              </div>
              <div className="dash-kpi-row">
                <p className="dash-kpi"><CountUp end={250} suffix="+" /></p>
                <span className="dash-badge">en 2026</span>
              </div>
              <p className="dash-sub">personnes formées au cours de l’année 2026</p>
              <div className="dash-chart" aria-hidden="true">
                {series.map((v, i) => (
                  <span
                    key={`${period}-${i}`}
                    className={`dash-bar${v >= 78 ? ' is-hot' : ''}`}
                    style={{ height: inView ? `${v}%` : '4%', transitionDelay: inView ? `${i * 60}ms` : '0ms' }}
                  />
                ))}
              </div>
              <ul className="dash-months" aria-hidden="true">
                {MONTHS.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </div>

          {/* Statistiques — bande compacte (taille et hauteur
              réduites de moitié) juste sous la carte, un petit trait
              vertical à gauche de chaque colonne, sans séparation
              horizontale. « +20 ans » sur UNE ligne, même style et
              même taille que 2018 / 6 / 250+. */}
          <ul
            className="container dash-stats"
            style={{ opacity: statsO, transform: `translate3d(0, ${statsY.toFixed(1)}px, 0)` }}
          >
            {STATS.map((s) => (
              <li className="dash-stat" key={s.label}>
                <strong>
                  {s.count !== undefined ? (
                    <CountUp end={s.count} prefix={s.prefix} suffix={s.suffix} />
                  ) : (
                    s.value
                  )}
                  {s.unit || ''}
                </strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="container dash-cta" style={{ opacity: statsO }}>
            <a className="btn btn-solid" href="#contact">
              Démarrer un projet <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
