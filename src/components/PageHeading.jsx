import Link from "next/link";
import { ChevronRight } from "lucide-react";
export default function PageHeading({ label, title, description, children }) {
  return (
    <div className="page-heading">
      <div className="breadcrumb">
        <Link href="/">Accueil</Link>
        <ChevronRight size={15} />
        <span>{label}</span>
      </div>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </div>
  );
}
