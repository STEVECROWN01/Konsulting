import LegalPage from '../components/legal';
import { BRAND, FOUNDER, EMAIL, BASE } from '../lib/brand';

export default function Cookies() {
  return (
    <LegalPage
      title="Cookies"
      description={`Politique de cookies du site ${BRAND}.`}
    >
      <p>
        Le site {BRAND} ({FOUNDER}, {BASE}) n’utilise <strong>aucun cookie</strong>{' '}
        à des fins de suivi, de mesure d’audience ou de publicité.
      </p>
      <p>
        Aucune technologie tierce n’est déposée sur votre terminal lors de votre
        visite. Seul le fonctionnement strict du site (affichage des pages et de
        leurs animations) est assuré, sans collecte de données de navigation.
      </p>
      <p>
        Si cette politique venait à évoluer, cette page serait mise à jour et la
        date de dernière révision y serait indiquée.
      </p>
      <p>
        Une question sur cette politique ? Écrivez à{' '}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
