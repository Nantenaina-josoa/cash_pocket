"use client";
import { useState, useSyncExternalStore } from "react";
import { Download, Search, ShieldCheck, Copy, Check, Info } from "lucide-react";
import { platforms, detectPlatform, formatSize } from "@/lib/platform.mjs";
import { useRelease, releasesUrl } from "@/lib/use-release";
import PlatformIcon from "./PlatformIcon";
const noop = () => () => {};

const requirements = {
  windows: {
    system: "Windows 10 / 11",
    ram: "8 Go",
    storage: "1 Go",
    details: "Minimum conseillé : 4 Go de RAM et 500 Mo libres. Les installateurs actuels sont x64.",
  },
  macos: {
    system: "macOS 14+",
    ram: "8 Go",
    storage: "1 Go",
    details: "Minimum conseillé : macOS 12, 4 Go de RAM et 500 Mo libres. Vérifiez Intel ou Apple Silicon selon le fichier.",
  },
  linux: {
    system: "Ubuntu 24.04 LTS",
    ram: "4 Go",
    storage: "1 Go",
    details: "Minimum conseillé : Ubuntu 22.04 ou Debian 12, 2 Go de RAM et 500 Mo libres. Choisissez DEB ou RPM selon votre distribution.",
  },
  android: {
    system: "Android 10+",
    ram: "4 Go",
    storage: "1 Go",
    details: "Minimum théorique : Android 7 (API 24), 2 Go de RAM et 500 Mo libres conseillés. Version Android maximale non confirmée. La compatibilité Android 13 doit encore être testée.",
  },
};

function SystemRequirements({ platform }) {
  const info = requirements[platform];
  return (
    <div className="my-4">
      <p className="muted text-xs font-semibold mb-2">
        Configuration recommandée · indicative
      </p>
      <dl className="grid grid-cols-3 gap-2">
        {[
          ["Système", info.system],
          ["RAM", info.ram],
          ["Espace libre", info.storage],
        ].map(([label, value]) => (
          <div key={label} className="min-w-0 rounded-xl border border-current/10 p-2 sm:p-3">
            <dt className="muted text-xs">{label}</dt>
            <dd className="font-semibold text-sm sm:text-base break-words mt-1">{value}</dd>
          </div>
        ))}
      </dl>
      <details className="hash">
        <summary>Configuration minimale et compatibilité</summary>
        <p className="muted mt-2">{info.details} Ces valeurs ne sont pas des résultats de tests.</p>
      </details>
    </div>
  );
}

const architectureLabels = {
  ARM64: "ARM64 · 64 bits",
  ARMv7: "ARMv7 · 32 bits",
  x64: "x64 · 64 bits",
  x86: "x86 · 32 bits",
  Universal: "Universal",
  "Non précisée": "Architecture non vérifiée",
};

function fileArchitecture(file) {
  if (file.platform === "android" && file.abis?.length) {
    return file.abis.map((abi) => ({
      "arm64-v8a": "ARM64 · 64 bits",
      "armeabi-v7a": "ARMv7 · 32 bits",
      x86_64: "x86_64 · 64 bits",
      x86: "x86 · 32 bits",
    })[abi] || abi).join(" / ");
  }
  return architectureLabels[file.architecture] || file.architecture;
}

function AndroidChoices({ files }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
      {[
        ["arm64-v8a", "ARM 64 bits", "La majorité des smartphones récents"],
        ["armeabi-v7a", "ARM 32 bits", "Appareils avec Android 32 bits"],
      ].map(([abi, title, description]) => {
        const available = files.some((f) => f.abis?.includes(abi));
        return (
          <div key={abi} className="rounded-xl border border-current/10 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong>{title}</strong>
              <span className="badge">
                <span className={available ? "status-dot" : "status-dot pending"} />
                {available ? "Disponible" : "Non annoncé"}
              </span>
            </div>
            <p className="muted text-xs mt-1">{description}</p>
          </div>
        );
      })}
      <p className="muted text-xs sm:col-span-2">
        Architecture annoncée par le nom du fichier publié. Choisissez selon le système de votre téléphone, pas seulement son processeur ou sa version Android.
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
          <span>{fileArchitecture(file)}</span>
          <span>{formatSize(file.size)}</span>
          {file.downloadCount !== null && <span>{file.downloadCount.toLocaleString("fr-FR")} téléchargements</span>}
        </div>
        {file.sha256 && <details className="hash">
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
        </details>}
      </div>
      <a
        className="button primary small"
        href={file.url}
      >
        <Download size={17} /> Télécharger
      </a>
    </div>
  );
}
export default function DownloadList() {
  const catalog = useRelease();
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
      <div className="notice mb-4" role="status">
        <ShieldCheck size={20} />
        <div>
          <b>{catalog.version ? `Version ${catalog.version}` : "Publications officielles"}</b>
          <p>Les fichiers sont hébergés sur GitHub Releases.</p>
        </div>
        <a className="button secondary small" href={releasesUrl}>Toutes les versions</a>
      </div>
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
      {catalog.loading ? (
        <div className="notice" role="status"><Info size={20} /><p>Chargement des publications…</p></div>
      ) : catalog.error ? (
        <div className="notice" role="status">
          <Info size={20} />
          <p>Le catalogue GitHub est momentanément inaccessible.</p>
          <a className="text-action" href={releasesUrl}>Accéder aux publications</a>
        </div>
      ) : !catalog.files.length && (
        <div className="notice">
          <Info size={20} />
          <p>Aucun installateur stable n’est encore publié sur GitHub Releases.</p>
        </div>
      )}
      <div className="grid gap-5 mt-7">
        {shown.map((p) => {
          const all = catalog.files.filter((f) => f.platform === p.id);
          const files = all.filter((f) =>
            `${f.name} ${fileArchitecture(f)} ${f.format}`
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
              {p.id === "android" && <AndroidChoices files={all} />}
              {files.length ? (
                files.map((f) => <FileRow key={f.url} file={f} />)
              ) : (
                <div className="empty-download">
                  <span>
                    {all.length
                      ? "Aucun résultat pour cette recherche."
                      : catalog.loading ? "Chargement…" : catalog.error ? "Consultez les publications GitHub." : "Aucun installateur publié pour le moment."}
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
