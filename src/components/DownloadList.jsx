"use client";
import { useState, useSyncExternalStore } from "react";
import { Download, Search, ShieldCheck, Copy, Check, Info } from "lucide-react";
import { platforms, detectPlatform, formatSize } from "@/lib/platform.mjs";
import generated from "@/data/generated.json";
import { asset } from "@/lib/paths";
import PlatformIcon from "./PlatformIcon";
const noop = () => () => {};

const requirements = {
  windows: {
    rows: [
      ["Système conseillé (minimum)", "Windows 10 64 bits"],
      ["Système recommandé", "Windows 11 64 bits"],
      ["Version maximale", "Non confirmée"],
      ["RAM (minimum / recommandée)", "4 Go / 8 Go ou plus"],
      ["Stockage libre (minimum / recommandé)", "500 Mo / 1 Go ou plus"],
      ["Processeur", "Double cœur / quatre cœurs recommandés"],
      ["Architecture des fichiers publiés", "x64 (Intel ou AMD 64 bits)"],
      ["Prérequis", "Microsoft Edge WebView2 à jour"],
    ],
    advice: "Choisissez EXE ou MSI selon votre préférence. Les deux formats ne nécessitent pas d'installation simultanée.",
  },
  macos: {
    rows: [
      ["Système conseillé (minimum)", "macOS 12 Monterey"],
      ["Système recommandé", "macOS 14 ou plus récent"],
      ["Version maximale", "Non confirmée"],
      ["RAM (minimum / recommandée)", "4 Go / 8 Go ou plus"],
      ["Stockage libre (minimum / recommandé)", "500 Mo / 1 Go ou plus"],
      ["Processeur", "Intel 64 bits / Apple Silicon recommandé"],
      ["Architecture annoncée du DMG", "Universal (Intel et Apple Silicon, à vérifier)"],
      ["Prérequis", "WKWebView fourni par macOS"],
    ],
    advice: "Vérifiez votre modèle dans À propos de ce Mac et utilisez un installateur dont la signature est vérifiée.",
  },
  linux: {
    rows: [
      ["Système conseillé (minimum)", "Ubuntu 22.04 ou Debian 12, ou distribution compatible"],
      ["Système recommandé", "Ubuntu 24.04 LTS ou distribution compatible à jour"],
      ["Version maximale", "Non confirmée ; dépend de la distribution"],
      ["RAM (minimum / recommandée)", "2 Go / 4 Go ou plus"],
      ["Stockage libre (minimum / recommandé)", "500 Mo / 1 Go ou plus"],
      ["Processeur", "Double cœur / quatre cœurs recommandés"],
      ["Architecture des fichiers publiés", "x86_64 (amd64)"],
      ["Prérequis", "WebKitGTK 4.1 et bibliothèques système compatibles"],
    ],
    advice: "Utilisez DEB sur Ubuntu/Debian ou RPM sur une distribution compatible. Les dépendances exactes du paquet peuvent imposer une version plus récente.",
  },
  android: {
    rows: [
      ["Version Android minimale théorique", "Android 7.0 (API 24, base Tauri 2)"],
      ["Version Android recommandée", "Android 10 ou supérieur, sous réserve de compatibilité"],
      ["Version Android maximale", "Non confirmée ; aucun plafond déclaré dans les sources"],
      ["RAM (minimum / recommandée)", "2 Go / 4 Go ou plus"],
      ["Stockage libre (minimum / recommandé)", "500 Mo / 1 Go ou plus"],
      ["Processeur", "ARM ; 64 bits conseillé"],
      ["Architecture de l'APK publié", "Non vérifiée (ARM32 / ARM64 à contrôler)"],
      ["Prérequis", "Android System WebView à jour"],
      ["Caméra et biométrie", "Facultatives, selon les fonctions utilisées"],
    ],
    advice: "Android 13 ne garantit pas à lui seul la compatibilité. En cas de refus d'installation, vérifiez le téléchargement complet, l'architecture et la signature de l'APK. Sauvegardez vos données avant toute désinstallation et contactez l'assistance si le problème persiste.",
  },
};

function SystemRequirements({ platform }) {
  const info = requirements[platform];
  return (
    <div className="rounded-xl border border-current/10 p-4 mb-4">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <Info size={18} aria-hidden="true" />
        <h3 className="font-semibold">Configuration système</h3>
        <span className="badge">À titre indicatif</span>
      </div>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
        {info.rows.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="muted">{label}</dt>
            <dd className="font-medium break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="muted text-sm mt-3">
        {info.advice}
      </p>
      <p className="muted text-xs mt-2">
        Les valeurs de RAM et de stockage sont des estimations, pas des limites
        imposées ni des résultats de tests. La compatibilité exacte dépend de
        l’installateur et de l’appareil.
      </p>
    </div>
  );
}
function FileRow({ file }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(file.sha256);
      setStatus("Copié");
    } catch {
      setStatus("Copie indisponible : sélectionnez le texte.");
    }
  }
  return (
    <div className="file-row">
      <div className="min-w-0">
        <strong className="break-all">{file.name}</strong>
        <div className="file-meta">
          <span>.{file.format}</span>
          <span>{file.architecture}</span>
          <span>{formatSize(file.size)}</span>
        </div>
        <details className="hash">
          <summary>
            <ShieldCheck size={15} /> SHA-256
          </summary>
          <div className="hash-value">
            <code>{file.sha256}</code>
            <button
              type="button"
              className="icon-button"
              aria-label="Copier SHA-256"
              onClick={copy}
            >
              {status === "Copié" ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
          <span aria-live="polite" className="text-xs">
            {status}
          </span>
        </details>
      </div>
      <a
        className="button primary small"
        href={asset(file.url)}
        download={file.name}
      >
        <Download size={17} /> Télécharger
      </a>
    </div>
  );
}
export default function DownloadList() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const suggested = useSyncExternalStore(
    noop,
    () => detectPlatform(navigator.userAgent),
    () => null,
  );
  const term = query.trim().toLowerCase();
  const shown = platforms.filter((p) => filter === "all" || filter === p.id);
  const suggestion = platforms.find((p) => p.id === suggested);
  return (
    <>
      <div className="download-tools">
        <div className="segmented" aria-label="Filtrer par système">
          {[["all", "Tous"], ...platforms.map((p) => [p.id, p.name])].map(
            ([id, name]) => (
              <button
                type="button"
                key={id}
                aria-pressed={filter === id}
                className={filter === id ? "selected" : ""}
                onClick={() => setFilter(id)}
              >
                {name}
              </button>
            ),
          )}
        </div>
        <label className="search-field">
          <Search size={19} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un format…"
            aria-label="Rechercher un installateur"
          />
        </label>
      </div>
      {suggestion && (
        <div className="notice">
          <Info size={20} />
          <div>
            Système détecté : <b>{suggestion.name}</b>. Vérifiez aussi votre
            architecture.
          </div>
          <button
            className="text-action"
            onClick={() => setFilter(suggestion.id)}
          >
            Afficher
          </button>
        </div>
      )}
      {!generated.files.length && (
        <div className="notice">
          <Info size={20} />
          <p>
            Les installateurs officiels ne sont pas encore publiés. Les
            téléchargements s’activeront automatiquement dès leur ajout.
          </p>
        </div>
      )}
      <div className="grid gap-5 mt-7">
        {shown.map((p) => {
          const all = generated.files.filter((f) => f.platform === p.id);
          const files = all.filter((f) =>
            `${f.name} ${f.architecture} ${f.format}`
              .toLowerCase()
              .includes(term),
          );
          return (
            <section id={p.id} className="card download-card" key={p.id}>
              <div className="download-card-header">
                <span className="feature-icon">
                  <PlatformIcon id={p.id} />
                </span>
                <div>
                  <h2>{p.name}</h2>
                  <p>
                    {p.description} · {p.formats}
                  </p>
                </div>
                {suggested === p.id && (
                  <span className="badge ml-auto">Votre système</span>
                )}
              </div>
              <SystemRequirements platform={p.id} />
              {generated.blockedFiles?.some((f) => f.platform === p.id) && (
                <div className="notice mb-4">
                  <Info size={20} />
                  <p>Un installateur est temporairement indisponible : le fichier complet doit être récupéré par le serveur de publication.</p>
                </div>
              )}
              {files.length ? (
                files.map((f) => <FileRow key={f.url} file={f} />)
              ) : (
                <div className="empty-download">
                  <span>
                    {all.length
                      ? "Aucun résultat pour cette recherche."
                      : "Aucun installateur publié pour le moment."}
                  </span>
                  <button
                    type="button"
                    className="button disabled small"
                    disabled
                  >
                    <Download size={16} /> Indisponible
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
