import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import site from "@/data/site.json";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="shell inner-page">
      <PageHeading
        label="Contact"
        title="Parlons de CashPocket."
        description="Une question sur l’installation, les téléchargements ou le site ? Retrouvez ici les options pour obtenir de l’aide."
      />
      <div className="grid gap-5 md:grid-cols-2">
        <section className="card prose-card">
          <span className="feature-icon">
            <Mail size={21} />
          </span>
          <h2>Coordonnées</h2>
          <p>Pour nous joindre au sujet de CashPocket :</p>
          <div className="grid gap-4 mt-5">
            {site.supportEmail && (
              <a
                className="flex items-center gap-3"
                href={`mailto:${site.supportEmail}`}
              >
                <Mail size={18} /> {site.supportEmail}
              </a>
            )}
            {site.supportPhone && (
              <a
                className="flex items-center gap-3"
                href={`tel:${site.supportPhone.replace(/\s+/g, "")}`}
              >
                <Phone size={18} /> {site.supportPhone}
              </a>
            )}
            {site.supportAddress && (
              <p className="flex items-center gap-3 m-0">
                <MapPin size={18} /> {site.supportAddress}
              </p>
            )}
          </div>
        </section>
        <section className="card prose-card">
          <span className="feature-icon">
            <MessageCircle size={21} />
          </span>
          <h2>Besoin d’aide ?</h2>
          <p>
            Les réponses aux questions courantes et les étapes d’installation
            sont disponibles sur le site.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link className="button secondary" href="/#faq">
              Questions fréquentes
            </Link>
            <Link className="button secondary" href="/guide/">
              Guide d’installation
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
