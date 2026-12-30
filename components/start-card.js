import Reveal from './reveal';
import StarLogo from './star-logo';

/**
 * Carte d'amorçage — équivalent de la section « Build what is less
 * without guesswork » du template Varrow : une grande carte présentée
 * EXACTEMENT comme le hero (mêmes marges, même rayon, même fond sombre
 * à lueur chaude) dans laquelle l'image centrée du collage se fond.
 *
 * Contenu : titre + description + CTA « Démarrer » (pilule blanche)
 * et l'étoile signature en GRAND dans l'angle inférieur droit de la
 * carte — le logo appartient à CETTE section, pas à la précédente.
 */
export default function StartCard() {
  return (
    <section className="startcard" aria-label="Nos engagements">
      <Reveal>
        <div className="startcard-card">
          <p className="startcard-kicker">Notre exigence</p>
          <h2 className="startcard-title">
            Une formation sur mesure,<br />
            sans place au hasard.
          </h2>
          <p className="startcard-lead">
            Programmes de formation sur demande : chaque contenu est construit à
            partir de vos besoins, validé avec vous avant le démarrage et
            arrimé au quotidien professionnel de vos équipes — devis
            personnalisé sous 48&nbsp;h.
          </p>
          <div className="startcard-actions">
            <a className="btn btn-solid" href="#contact">
              Démarrer <span className="arrow">↗</span>
            </a>
          </div>

          {/* Étoile signature — angle inférieur droit de CETTE carte */}
          <div className="startcard-star" aria-hidden="true">
            <StarLogo size={140} title="" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
