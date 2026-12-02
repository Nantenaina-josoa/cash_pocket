import Link from "next/link";
import {
  ArrowRight,
  Download,
  ShieldCheck,
  MonitorSmartphone,
} from "lucide-react";
import DashboardPreview from "./DashboardPreview";
import Reveal from "./Reveal";
export default function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-grid">
        <Reveal>
          <div className="eyebrow">
            <span className="status-dot" /> Votre compagnon financier
          </div>
          <h1>
            Vos finances.
            <br />
            <span className="accent">Dans votre poche.</span>
          </h1>
          <p className="hero-description">
            Retrouvez CashPocket sur vos appareils. Gérez votre argent,
            consultez vos dépenses et accédez aux outils essentiels depuis une
            seule application.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link className="button primary" href="/download/">
              <Download size={20} /> Télécharger CashPocket{" "}
              <ArrowRight size={18} />
            </Link>
            <Link className="button secondary" href="#fonctionnalites">
              Découvrir
            </Link>
          </div>
          <div className="hero-meta">
            <span>
              <MonitorSmartphone size={18} /> Multi-plateforme
            </span>
            <span>
              <ShieldCheck size={18} /> Publications officielles
            </span>
          </div>
        </Reveal>
        <Reveal>
          <DashboardPreview />
        </Reveal>
      </div>
    </section>
  );
}
