import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import CountUp from './count-up';

/**
 * « Live client dashboard » — repères chiffrés.
 *
 * Reproduit le tableau de bord du template Varrow : carte inclinée en 3D
 * (rotateX au repos, redressement au survol), compteur qui monte à
 * l'arrivée dans le cadre, barres qui poussent en cascade (délais
 * décalés), onglet Mois / Année qui relance la distribution. L'entrée de
 * la carte elle-même est un basculement de perspective : elle arrive
 * basse et très inclinée, puis se pose sur son angle de repos.
 */

const STATS = [
  { count: 20, suffix: '+', unit: 'ans', label: 'D’expérience en management hôtelier.' },
  { value: '2018', label: 'Création de Konsulting et lancement de l’activité indépendante de formation.' },
  { count: 4, suffix: '', unit: 'ans', label: 'D’enseignement à l’École hôtelière de Nice.' },
  { count: 185, suffix: '', unit: 'personnes formées · 8 organismes', label: 'Bilan présenté pour l’année 2023.' },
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

  return (
    <section className="dash frame frame--bleed" id="resultats" aria-label="Repères chiffrés">
      <div className="container">
        <Reveal className="dash-head">
          <p className="kicker">Repères chiffrés</p>
          <h2 className="dash-title">
            Une expérience construite<br />
            sur le terrain, <em>enrichie par la transmission.</em>
          </h2>
        </Reveal>

        <div className={`dash-stage${inView ? ' is-in' : ''}`} ref={stageRef}>
          <div
            className="dash-card"
            role="img"
            aria-label="Aperçu de tableau de bord : 185 personnes formées auprès de 8 organismes en 2023"
          >
            <div className="dash-top">
              <p className="dash-eyebrow">Bilan pédagogique — Année 2023</p>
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
              <p className="dash-kpi"><CountUp end={185} /></p>
              <span className="dash-badge">8 organismes</span>
            </div>
            <p className="dash-sub">personnes formées au cours de l’année 2023</p>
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

        <Reveal as="ul" className="dash-stats">
          {STATS.map((s) => (
            <li className="dash-stat" key={s.label}>
              <strong>
                {s.count !== undefined ? (
                  <>
                    <CountUp end={s.count} suffix={s.suffix} />
                    {s.unit ? <span className="unit">{s.unit}</span> : null}
                  </>
                ) : (
                  s.value
                )}
              </strong>
              <span>{s.label}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
