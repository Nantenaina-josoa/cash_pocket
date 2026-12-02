"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import Brand from "./Brand";
import ThemeToggle from "./ThemeToggle";
const links = [
  ["/", "Accueil"],
  ["/#fonctionnalites", "Fonctionnalités"],
  ["/download/", "Téléchargements"],
  ["/guide/", "Installation"],
  ["/contact/", "Contact"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const nav = links.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      aria-current={path === href ? "page" : undefined}
    >
      {label}
    </Link>
  ));
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigation principale">
          {nav}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            className="button primary small header-download"
            href="/download/"
          >
            <Download size={17} /> Télécharger
          </Link>
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="mobile-nav shell"
          id="mobile-nav"
          aria-label="Navigation mobile"
        >
          {nav}
        </nav>
      )}
    </header>
  );
}
