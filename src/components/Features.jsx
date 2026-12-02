import {
  Wallet,
  ReceiptText,
  ScanText,
  Calculator,
  FileDown,
  MonitorSmartphone,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
const features = [
  {
    Icon: Wallet,
    title: "Gestion financière",
    text: "Retrouvez vos revenus et vos dépenses dans un espace organisé.",
  },
  {
    Icon: ReceiptText,
    title: "Suivi des transactions",
    text: "Consultez et organisez vos opérations du quotidien.",
  },
  {
    Icon: ScanText,
    title: "Scanner de texte",
    text: "Utilisez la reconnaissance de texte (OCR) pour vos documents.",
  },
  {
    Icon: Calculator,
    title: "Calculatrice",
    text: "Effectuez vos calculs financiers directement dans l’application.",
  },
  {
    Icon: FileDown,
    title: "Export de données",
    text: "Retrouvez les options d’export PDF et TXT.",
  },
  {
    Icon: MonitorSmartphone,
    title: "Plusieurs appareils",
    text: "Une distribution prévue pour ordinateur, smartphone et tablette.",
  },
];
export default function Features() {
  return (
    <section id="fonctionnalites" className="section tinted">
      <div className="shell">
        <SectionTitle
          label="FONCTIONNALITÉS"
          title="L’essentiel, bien organisé."
          description="Des outils pensés pour simplifier la gestion de vos finances."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ Icon, title, text }) => (
            <Reveal key={title} className="card feature-card">
              <span className="feature-icon">
                <Icon size={23} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
