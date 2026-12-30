import { useRef } from 'react';
import CenterMorphModal from './ui/center-morph-modal';
import StarLogo from './star-logo';

/**
 * Modal « Découvrir cette formation » (retour 30/12, 7ᵉ revue) :
 * le bouton « Découvrir cette formation » d'une carte de la pile
 * « Formations » ouvre une PRÉSENTATION COMPLÈTE de CETTE formation,
 * très designée, au design d'ouverture « Center Morph Modal ».
 *
 * Retour 30/12 (8ᵉ revue) :
 * — à l'ouverture, le panneau se présente depuis le HAUT (le bas se
 *   découvre au scroll) — corrigé dans le composant de modal ;
 * — la croix porte un FOND CIRCULAIRE BLANC avec effet au survol ;
 * — les TROIS colonnes (durée / format / modalités) présentent leur
 *   contenu en PUCEs, comme des listes à points ;
 * — le CTA « Discutons de votre projet » n'ouvre PLUS le chat : le
 *   modal actuel se REFERME D'ABORD de lui-même — la surface se
 *   replie en RÉTRÉCISSANT progressivement, rapidement — puis le
 *   MODAL DE DEMANDE DE VIS apparaît juste après.
 */

const MODALITES = [
  {
    t: 'Durée',
    d: [
      'Un ou plusieurs jours selon la thématique',
      'Modules ajustables à vos objectifs',
    ],
  },
  {
    t: 'Format',
    d: [
      'Présentiel dans vos locaux',
      'Distanciel ou hybride',
    ],
  },
  {
    t: 'Modalités',
    d: [
      'Intra-entreprise ou inter-entreprise',
      'Programme construit sur mesure',
    ],
  },
];

export default function FormationModal({ domain, open, onClose }) {
  const modalRef = useRef(null);

  if (!domain) return null;

  const discuss = () => {
    /* Retour 8ᵉ revue : le CTA ouvre LE MODAL DE DEVIS. Le modal de
       formation se referme D'ABORD de lui-même — repli + rétrécissement
       progressif, rapide (≈ 0,23 s) — puis le modal de devis apparaît,
       sans délai perceptible. */
    if (modalRef.current) modalRef.current.requestClose();
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('open-devis'));
    }, 210);
  };

  return (
    <CenterMorphModal
      ref={modalRef}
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
              Modalités — le contenu est présenté en PUCEs (8ᵉ revue). */}
          <div className="formation-cols">
            {MODALITES.map((m) => (
              <div className="formation-col" key={m.t}>
                <b>{m.t}</b>
                <ul className="formation-col-list">
                  {m.d.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* CTA : demander un devis — le modal se referme en
              rétrécissant, puis le MODAL DE DEVIS apparaît. */}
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
