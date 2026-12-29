import Link from 'next/link';
import { BRAND, FOUNDER, EMAIL, BASE } from '../lib/brand';

export default function ConditionsGenerales() {
  return (
    <div className="legal-page">
      <div className="container legal-container">
        <p className="kicker">Autres liens</p>
        <h1 className="title">Conditions générales</h1>
        <div className="legal-body">
          <h2>Objet</h2>
          <p>
            Les présentes conditions générales régissent l’utilisation du site de{' '}
            {BRAND} ({FOUNDER}, {BASE}) et l’information présentée : domaines de
            formation, méthode de travail et modalités de contact.
          </p>
          <h2>Informations présentées</h2>
          <p>
            Les contenus du site (programmes, repères chiffrés, témoignages) sont
            fournis à titre d’information. Chaque mission de formation fait l’objet
            d’une proposition personnalisée : contenu, modalités, calendrier et
            tarifs sont confirmés par devis avant tout engagement.
          </p>
          <h2>Demandes de devis et de rendez-vous</h2>
          <p>
            Les demandes transmises via le site (formulaire de devis, prise de
            rendez-vous) reçoivent une réponse sous 48&nbsp;h ouvrées. Aucun
            engagement ne naît de la simple transmission d’une demande.
          </p>
          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus du site (textes, identité visuelle, photographies
            libres de droit créditées) est protégé. Toute reproduction sans
            autorisation est interdite.
          </p>
          <h2>Contact</h2>
          <p>
            Pour toute question relative à ces conditions :{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
        <p className="legal-back">
          <Link href="/">← Retour à l’accueil</Link>
        </p>
      </div>
    </div>
  );
}
