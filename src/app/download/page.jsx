import Link from "next/link";
import { BookOpen } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import DownloadList from "@/components/DownloadList";
export const metadata = { title: "Téléchargements" };
export default function DownloadPage() {
  return (
    <div className="shell inner-page">
      <PageHeading
        label="Téléchargements"
        title="Télécharger CashPocket."
        description="Sélectionnez votre système, votre format et l’architecture de votre appareil."
      />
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
