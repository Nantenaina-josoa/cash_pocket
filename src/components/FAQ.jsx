import { Plus } from "lucide-react";
import Link from "next/link";
import SectionTitle from "./SectionTitle";
const questions = [
  [
    "Où sont hébergés les installateurs ?",
    "Les fichiers disponibles sont servis directement depuis ce site. Aucune redirection vers GitHub Releases n’est nécessaire.",
  ],
  [
    "Pourquoi un téléchargement est-il indisponible ?",
    "Le fichier correspondant n’a pas encore été ajouté au site. Aucun lien fictif n’est proposé.",
  ],
  [
    "Comment choisir le bon format ?",
    "Sélectionnez votre système, puis le format et l’architecture compatibles avec votre appareil.",
  ],
  [
    "Comment vérifier un fichier téléchargé ?",
    "Comparez son empreinte SHA-256 avec celle indiquée sur la page de téléchargement.",
  ],
  [
    "Existe-t-il une version iOS ?",
    "Ce site prévoit Windows, macOS, Linux et Android. Aucune version iOS n’est annoncée ici.",
  ],
];
export default function FAQ() {
  return (
    <section className="section tinted" id="faq">
      <div className="shell faq-grid">
        <div>
          <SectionTitle
            label="ASSISTANCE"
            title="Des questions ?"
            description="Retrouvez les réponses essentielles avant d’installer CashPocket."
          />
          <Link href="/guide/" className="button secondary">
            Consulter le guide
          </Link>
        </div>
        <div className="faq-list">
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={19} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
