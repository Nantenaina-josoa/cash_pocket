import Link from "next/link";
import { asset } from "@/lib/paths";
export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label="CashPocket — accueil">
      <img src={asset("/icon.png")} alt="" width="40" height="40" />
      <span>
        Cash<span className="accent">Pocket</span>
      </span>
    </Link>
  );
}
