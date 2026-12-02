"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { platforms } from "@/lib/platform.mjs";
import { useRelease } from "@/lib/use-release";
import PlatformIcon from "./PlatformIcon";
import SectionTitle from "./SectionTitle";
export default function PlatformCards() {
  const catalog = useRelease();
  return (
    <section className="section shell" id="plateformes">
      <SectionTitle
        label="PLATEFORMES"
        title="À chacun son appareil."
        description="Choisissez votre système et retrouvez les formats d’installation disponibles."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {platforms.map((p) => {
          const count = catalog.files.filter(
            (f) => f.platform === p.id,
          ).length;
          return (
            <Link
              key={p.id}
              href={`/download/#${p.id}`}
              className="card platform-card"
            >
              <div className="flex justify-between items-start">
                <span className="feature-icon">
                  <PlatformIcon id={p.id} />
                </span>
                <ArrowUpRight size={20} className="muted" />
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <span className="format-label">{p.formats}</span>
              <span className="availability">
                <span className={count ? "status-dot" : "status-dot pending"} />
                {count
                  ? `${count} fichier(s) disponible(s)`
                  : catalog.loading ? "Chargement…" : catalog.error ? "Voir les publications" : "En attente de publication"}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
