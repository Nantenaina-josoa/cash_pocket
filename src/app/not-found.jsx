import Link from "next/link";
export default function NotFound() {
  return (
    <div className="shell inner-page text-center">
      <p className="overline">ERREUR 404</p>
      <h1 className="mt-4">Page introuvable.</h1>
      <p className="muted mt-4">Cette page n’existe pas ou a été déplacée.</p>
      <Link className="button primary mt-8" href="/">
        Retour à l’accueil
      </Link>
    </div>
  );
}
