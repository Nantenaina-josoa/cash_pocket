"use client";
import { useState, useSyncExternalStore } from "react";
import { Download, Search, ShieldCheck, Copy, Check, Info } from "lucide-react";
import { platforms, detectPlatform, formatSize } from "@/lib/platform.mjs";
import generated from "@/data/generated.json";
import { asset } from "@/lib/paths";
import PlatformIcon from "./PlatformIcon";
const noop = () => () => {};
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
