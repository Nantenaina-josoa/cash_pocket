import "./globals.css";
import "./theme-polish.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StartupSplash from "@/components/StartupSplash";
import { asset } from "@/lib/paths";
export const metadata = {
  title: {
    default: "CashPocket — Vos finances dans votre poche",
    template: "%s | CashPocket",
  },
  description:
    "Retrouvez CashPocket pour Windows, macOS, Linux et Android. Téléchargements, guides et nouveautés.",
  icons: { icon: asset("/icon.png") },
};
const themeScript = `try{var t=localStorage.getItem('cashpocket-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;
export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <StartupSplash />
        <a className="skip-link" href="#main">
          Aller au contenu
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
