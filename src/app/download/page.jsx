import Link from "next/link";
import { ShieldCheck, BookOpen } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import DownloadList from "@/components/DownloadList";
import site from "@/data/site.json";
export const metadata = { title: "Téléchargements" };
export default function DownloadPage() {
  return (
    <div className="shell inner-page">
      <PageHeading
        label="Téléchargements"
        title="Télécharger CashPocket."
        description="Sélectionnez votre système, votre format et l’architecture de votre appareil."
      >
        <div className="flex flex-wrap gap-3 mt-6">
          <span className="badge">
            <span
              className={site.version ? "status-dot" : "status-dot pending"}
            />
            {site.version
              ? `Version ${site.version}`
              : "Version non renseignée"}
          </span>
          <span className="badge">
            <ShieldCheck size={16} /> SHA-256
          </span>
        </div>
      </PageHeading>
      <DownloadList />
      <div className="notice mt-8">
        <BookOpen size={22} />
        <div>
          <b>Besoin d’aide pour installer CashPocket ?</b>
          <p>Suivez les étapes correspondant à votre système.</p>
        </div>
        <Link className="button secondary small" href="/guide/">
          Guide
        </Link>
      </div>
    </div>
  );
}
