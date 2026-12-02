"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
function subscribe(cb) {
  window.addEventListener("cashpocket-theme", cb);
  window.addEventListener("storage", cb);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", cb);
  return () => {
    window.removeEventListener("cashpocket-theme", cb);
    window.removeEventListener("storage", cb);
    media.removeEventListener("change", cb);
  };
}
function theme() {
  try {
    return (
      localStorage.getItem("cashpocket-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );
  } catch {
    return "light";
  }
}
export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => theme() === "dark",
    () => false,
  );
  function toggle() {
    const next = theme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("cashpocket-theme", next);
    } catch {}
    window.dispatchEvent(new Event("cashpocket-theme"));
  }
  return (
    <button
      type="button"
      className="icon-button"
      onClick={toggle}
      aria-label={dark ? "Activer le thème clair" : "Activer le thème sombre"}
      title="Changer de thème"
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
