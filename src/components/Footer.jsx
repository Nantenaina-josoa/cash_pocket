import Link from "next/link";
import Brand from "./Brand";
import site from "@/data/site.json";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="muted mt-4 max-w-xs">
              Un espace pour retrouver les installateurs et les ressources de
              CashPocket.
            </p>
          </div>
          <div>
            <h3>Application</h3>
            <Link href="/download/">Téléchargements</Link>
            <Link href="/#fonctionnalites">Fonctionnalités</Link>
            <Link href="/changelog/">Versions</Link>
          </div>
          <div>
            <h3>Ressources</h3>
            <Link href="/guide/">Guide d’installation</Link>
            <Link href="/#faq">Questions fréquentes</Link>
            <Link href="/privacy/">Confidentialité</Link>
          </div>
          <div>
            <h3>Contact</h3>
            {site.supportEmail && (
              <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
            )}
            <Link href="/contact/">Page de contact</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CashPocket</span>
          <span>Windows · macOS · Linux · Android</span>
        </div>
      </div>
    </footer>
  );
}
