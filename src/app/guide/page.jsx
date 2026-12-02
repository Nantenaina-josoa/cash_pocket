import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import PlatformIcon from "@/components/PlatformIcon";
export const metadata = { title: "Guide d’installation" };
const guides = [
  {
    id: "windows",
    name: "Windows",
    steps: [
      "Téléchargez le fichier .exe ou .msi correspondant à votre architecture.",
      "Vérifiez son empreinte SHA-256 et l’identité de l’éditeur.",
      "Ouvrez l’installateur et suivez les instructions. Lancez ensuite CashPocket depuis le menu Démarrer.",
    ],
    code: "Get-FileHash .\\CashPocket-x64.exe -Algorithm SHA256",
  },
  {
    id: "macos",
    name: "macOS",
    steps: [
      "Choisissez Intel (x64) ou Apple Silicon (ARM64) dans À propos de ce Mac.",
      "Téléchargez le fichier .dmg ou .pkg compatible et vérifiez son intégrité.",
      "Ouvrez le DMG puis glissez l’application vers Applications, ou suivez l’assistant PKG. Ne contournez pas les protections de macOS si le fichier n’est pas vérifié.",
    ],
    code: "shasum -a 256 CashPocket-arm64.dmg",
  },
  {
    id: "linux",
    name: "Linux",
    steps: [
      "Sélectionnez DEB pour Debian/Ubuntu, RPM pour une distribution compatible ou AppImage si disponible.",
      "Vérifiez le fichier puis utilisez la commande correspondant à votre distribution. Les noms ci-dessous sont des exemples à remplacer.",
      "Pour AppImage, rendez le fichier exécutable puis lancez-le.",
    ],
    code: "sha256sum CashPocket-x64.deb\nsudo apt install ./CashPocket-x64.deb\n# Fedora :\nsudo dnf install ./CashPocket-x64.rpm\n# AppImage :\nchmod +x CashPocket-x64.AppImage\n./CashPocket-x64.AppImage",
  },
  {
    id: "android",
    name: "Android",
    steps: [
      "Téléchargez l’APK compatible avec votre appareil.",
      "Vérifiez que le fichier provient de la distribution officielle.",
      "Ouvrez l’APK. Si Android le demande, autorisez temporairement l’installation depuis cette source, puis désactivez cette autorisation après installation.",
    ],
  },
];
export default function Guide() {
  return (
    <div className="shell inner-page">
      <PageHeading
        label="Installation"
        title="Installer CashPocket."
        description="Des étapes simples pour chaque plateforme. Les noms de fichiers sont illustratifs : utilisez ceux réellement publiés."
      />
      <div className="grid gap-5">
        {guides.map((g) => (
          <article className="card prose-card" id={g.id} key={g.id}>
            <div className="flex items-center gap-3">
              <span className="feature-icon">
                <PlatformIcon id={g.id} />
              </span>
              <h2>{g.name}</h2>
            </div>
            <ol>
              {g.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            {g.code && (
              <pre>
                <code>{g.code}</code>
              </pre>
            )}
            <Link
              href={`/download/#${g.id}`}
              className="text-action inline-block mt-4"
            >
              Voir les téléchargements {g.name} →
            </Link>
          </article>
        ))}
      </div>
      <div className="notice mt-6">
        <p>
          Les prérequis système précis dépendent des versions réelles de
          CashPocket. Consultez les notes de publication avant installation.
        </p>
      </div>
    </div>
  );
}
