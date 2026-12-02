import PageHeading from "@/components/PageHeading";
import site from "@/data/site.json";
export const metadata = { title: "Confidentialité" };
export default function Privacy() {
  return (
    <div className="shell inner-page">
      <PageHeading
        label="Confidentialité"
        title="Votre confidentialité."
        description="Informations relatives au fonctionnement de ce mini-site de téléchargement."
      />
      <article className="card prose-card">
        <h2>Fonctionnement du site</h2>
        <p>
          Ce site statique ne contient pas de compte utilisateur, de formulaire
          de collecte ni de script de suivi publicitaire dans son code source.
        </p>
        <h2>Préférences locales</h2>
        <p>
          Le thème clair ou sombre peut être conservé dans le stockage local de
          votre navigateur. La détection indicative du système est effectuée
          dans le navigateur.
        </p>
        <h2>Hébergement</h2>
        <p>
          Le fournisseur d’hébergement peut traiter des données techniques de
          connexion, notamment à des fins de sécurité et de fonctionnement. Les
          modalités dépendent de l’hébergeur choisi.
        </p>
        <h2>Téléchargements GitHub</h2>
        <p>Le navigateur interroge GitHub pour afficher les versions disponibles. GitHub reçoit les informations techniques de connexion lors de ces requêtes et des téléchargements.</p>
        <h2>Application CashPocket</h2>
        <p>
          Cette page concerne uniquement le mini-site. Elle ne décrit pas les
          traitements de données de l’application CashPocket elle-même.
        </p>
        {site.supportEmail && (
          <>
            <h2>Contact</h2>
            <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
          </>
        )}
      </article>
    </div>
  );
}
