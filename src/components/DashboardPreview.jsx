"use client";
import { useState } from "react";
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  LayoutDashboard,
  ReceiptText,
  ScanText,
  Calculator,
  PieChart,
  MoreHorizontal,
  RotateCcw,
} from "lucide-react";
export default function DashboardPreview() {
  const [replay, setReplay] = useState(0);
  return (
    <div className="preview-wrap">
      <div className="preview-caption">
        <span className="status-dot" /> Illustration de l’interface{" "}
        <button
          type="button"
          className="chart-replay ml-auto"
          onClick={() => setReplay((value) => value + 1)}
          aria-label="Rejouer l’animation du graphique"
          title="Rejouer l’animation du graphique"
        >
          <RotateCcw size={16} /> Rejouer
        </button>
      </div>
      <div className="dashboard" aria-hidden="true">
        <div className="dash-sidebar">
          <div className="dash-logo">
            <Wallet size={17} />
          </div>
          {[LayoutDashboard, ReceiptText, ScanText, Calculator, PieChart].map(
            (Icon, i) => (
              <div key={i} className={i === 0 ? "dash-nav active" : "dash-nav"}>
                <Icon size={17} />
              </div>
            ),
          )}
        </div>
        <div className="dash-body">
          <div className="flex items-center justify-between gap-2">
            <div>
              <small>Vue d’ensemble</small>
              <h3>Mon portefeuille</h3>
            </div>
            <div className="dash-avatar">CP</div>
          </div>
          <div className="dash-balance">
            <span>Solde total · Exemple</span>
            <strong>1 250,00 €</strong>
            <div className="flex items-center gap-2 text-xs">
              <ArrowUpRight size={15} /> Aperçu des finances
            </div>
          </div>
          <div className="dash-stats">
            <div>
              <span>
                <ArrowDownLeft size={14} /> Revenus
              </span>
              <b>1 800 €</b>
            </div>
            <div>
              <span>
                <ArrowUpRight size={14} /> Dépenses
              </span>
              <b>550 €</b>
            </div>
          </div>
          <div className="dash-chart">
            <div className="flex justify-between items-center">
              <b>Activité</b>
              <MoreHorizontal size={18} />
            </div>
            <div className="bars" key={replay}>
              {[32, 65, 48, 88, 58, 76, 44, 92, 64, 80].map((h, i) => (
                <div key={i} style={{ height: `${h}%`, "--bar-delay": `${i * 45}ms` }} />
              ))}
            </div>
            <div className="flex justify-between text-xs muted">
              <span>Lun</span>
              <span>Mer</span>
              <span>Ven</span>
              <span>Dim</span>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-tag">
        <span className="feature-icon">
          <ReceiptText size={19} />
        </span>
        <div>
          <b>Vos dépenses</b>
          <small>Au même endroit</small>
        </div>
      </div>
    </div>
  );
}
