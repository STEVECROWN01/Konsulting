import LegalPage from '../components/legal';

export default function Confidentialite() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      description="Politique de confidentialité du site LK Konsulting — Claude Elkaim."
    >
      <h2>Données collectées</h2>
      <p>
        Ce site ne met en place aucun formulaire de collecte de données et n’utilise aucun
        outil de mesure d’audience ni traceur publicitaire. Les échanges avec l’éditeur se
        font par courrier électronique, depuis votre propre logiciel de messagerie.
      </p>
      <h2>Cookies</h2>
      <p>
        Aucun cookie n’est déposé lors de la navigation sur ce site.
      </p>
      <h2>Contact</h2>
      <p>
        Pour toute question relative à cette politique :{' '}
        <a href="mailto:claude.elkaim@lk-konsulting.com">claude.elkaim@lk-konsulting.com</a>.
      </p>
    </LegalPage>
  );
}
