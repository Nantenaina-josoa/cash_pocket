import Link from "next/link";
import { Download } from "lucide-react";
export default function CallToAction() {
  return (
    <section className="shell section">
      <div className="cta">
        <div>
          <span className="overline">CASHPOCKET</span>
          <h2>Prêt à prendre vos finances en main ?</h2>
          <p>Retrouvez les versions disponibles pour votre appareil.</p>
        </div>
        <Link className="button cta-button" href="/download/">
          <Download size={20} /> Voir les téléchargements
        </Link>
      </div>
    </section>
  );
}
