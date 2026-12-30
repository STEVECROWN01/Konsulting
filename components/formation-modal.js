import CenterMorphModal from './ui/center-morph-modal';
import StarLogo from './star-logo';
import { FOUNDER } from '../lib/brand';

/**
 * Modal « Découvrir cette formation » (retour 30/12, 7ᵉ revue) :
 * le bouton « Découvrir cette formation » d'une carte de la pile
 * « Formations » n'emmène PLUS vers la section « Parlons-en » — il
 * ouvre une PRÉSENTATION COMPLÈTE de CETTE formation, très designée,
 * au design d'ouverture « Center Morph Modal » recommandé (surface
 * dépliée depuis le centre exact).
 *
 * La présentation suit le site de référence (lk-konsulting.com) :
 * titre, mention de certification/expérience, points clés — puis les
 * modalités générales communes (durée, formats, modalités) et un CTA
 * « Discutons de votre projet » qui ouvre LE CHAT.
 */

const MODALITES = [
  {
    t: 'Durée',
    d: 'Un ou plusieurs jours, selon la thématique et les objectifs visés.',
  },
  {
    t: 'Format',
    d: 'Présentiel, distanciel ou hybride — la méthode épouse vos formats.',
  },
  {
    t: 'Modalités',
    d: 'Intra-entreprise ou inter-entreprise, programme construit sur mesure.',
  },
];

export default function FormationModal({ domain, open, onClose }) {
  if (!domain) return null;

  const discuss = () => {
    /* Le CTA ouvre LE CHAT — discuter du programme avec le formateur —
       puis referme la présentation : la conversation prend le relais. */
    window.dispatchEvent(new CustomEvent('open-chat'));
    window.setTimeout(() => {
      onClose();
    }, 260);
  };

  return (
    <CenterMorphModal
      open={open}
      onClose={onClose}
      ariaLabel={`Formation ${domain.name} — présentation détaillée`}
      className="formation-modal"
      maxWidth="36rem"
    >
      <div className="formation-body">
        {/* Couverture : image pleine largeur, arrondis HAUTS conservés
            (30 px — ceux du panneau), numéro en pastille. */}
        <div className="formation-cover">
          <img src={domain.img} alt={domain.alt} loading="lazy" decoding="async" />
          <span className="formation-num">{domain.num}</span>
        </div>

        <div className="formation-content">
          {/* Mention de certification / d'expérience — comme le site
              de référence, elle accompagne le titre. */}
          <p className="formation-cert">{domain.cert}</p>
          <h3 className="formation-title">{domain.name}</h3>
          <p className="formation-heading">{domain.heading}</p>

          <p className="formation-eyebrow">Ce que vous travaillerez</p>
          <ul className="formation-points">
            {domain.bullets.map((b) => (
              <li key={b}>
                <span className="formation-point-dot" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>

          {/* Trois petites colonnes en bas : Durée / Format /
              Modalités — les modalités générales communes du site de
              référence. */}
          <div className="formation-cols">
            {MODALITES.map((m) => (
              <div className="formation-col" key={m.t}>
                <b>{m.t}</b>
                <span>{m.d}</span>
              </div>
            ))}
          </div>

          {/* CTA : discuter du programme — ouvre LE CHAT. */}
          <button type="button" className="formation-cta" onClick={discuss}>
            Discutons de votre projet
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </button>

          <div className="formation-star" aria-hidden="true">
            <StarLogo size={92} title="" />
          </div>
        </div>
      </div>
    </CenterMorphModal>
  );
}
