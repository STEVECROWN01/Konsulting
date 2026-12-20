import LegalPage from '../components/legal';
import { BRAND, FOUNDER, ROLE, EMAIL, BASE } from '../lib/brand';

export default function MentionsLegales() {
  return (
    <LegalPage
      title="Mentions légales"
      description={`Mentions légales du site ${BRAND}.`}
    >
      <h2>Éditeur du site</h2>
      <p>
        {FOUNDER} — {BRAND}, {ROLE}.<br />
        {BASE}, Provence-Alpes-Côte d’Azur, France.<br />
        Contact : <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par Vercel, Inc. — <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">www.vercel.com</a>.
      </p>
      <h2>Propriété intellectuelle</h2>
      <p>
        L’ensemble des contenus du site (textes, structure, visuels) est protégé par le droit
        d’auteur. Toute reproduction non autorisée est interdite. Les photographies
        proviennent de la banque d’images Pexels, utilisées dans le cadre de sa licence
        d’utilisation (voir <a href="/assets/image-sources.md">la liste des sources</a>).
      </p>
      <h2>Information complémentaire</h2>
      <p>
        Les informations réglementaires complémentaires (numéro SIRET et statut
        administratif) seront ajoutées après validation par l’éditeur.
      </p>
      <p>
        Les informations d’identité affichées sur ce site de démonstration (nom,
        e-mail, localisation) sont provisoires et seront finalisées avec
        l’éditeur.
      </p>
    </LegalPage>
  );
}
