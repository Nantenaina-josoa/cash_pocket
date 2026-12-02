"use client";
import { useState, useRef } from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  ZoomIn,
  X,
  ImageIcon,
} from "lucide-react";
import generated from "@/data/generated.json";
import { asset } from "@/lib/paths";
import SectionTitle from "./SectionTitle";
const devices = [
  ["desktop", "Ordinateur", Monitor],
  ["tablet", "Tablette", Tablet],
  ["android", "Android", Smartphone],
];
export default function Gallery() {
  const [device, setDevice] = useState("desktop");
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const items = generated.screenshots.filter((x) => x.device === device);
  return (
    <section className="section shell" id="captures">
      <SectionTitle
        label="INTERFACE"
        title="CashPocket en images."
        description="Découvrez les captures réelles de l’application, lorsqu’elles sont publiées."
      />
      <div className="segmented" aria-label="Appareil">
        {devices.map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            aria-pressed={device === id}
            onClick={() => setDevice(id)}
            className={device === id ? "selected" : ""}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </div>
      {items.length ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {items.map((item) => (
            <button
              key={item.url}
              className="gallery-item card"
              onClick={() => {
                setSelected(item);
                dialog.current.showModal();
              }}
            >
              <img src={asset(item.url)} alt={item.name} loading="lazy" />
              <span>
                {item.name}
                <ZoomIn size={18} />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="gallery-empty">
          <ImageIcon size={34} />
          <b>Captures bientôt disponibles</b>
          <p>
            Les images officielles n’ont pas encore été ajoutées pour cet
            appareil.
          </p>
        </div>
      )}
      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          type="button"
          className="icon-button lightbox-close"
          aria-label="Fermer l’image"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        {selected && <img src={asset(selected.url)} alt={selected.name} />}
      </dialog>
    </section>
  );
}
