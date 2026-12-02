"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset } from "@/lib/paths";

const splashKey = "cashpocket-startup-splash-seen";

export default function StartupSplash() {
  const [visible, setVisible] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = Boolean(sessionStorage.getItem(splashKey));
      if (alreadySeen && !started.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      sessionStorage.setItem(splashKey, "true");
    } catch {
      // Continue without session storage when browser privacy settings block it.
    }

    started.current = true;
    const showTimeout = window.setTimeout(() => setVisible(true), 0);
    const hideTimeout = window.setTimeout(() => setVisible(false), 3000);
    return () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(hideTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="startup-splash"
          role="status"
          aria-label="CashPocket démarre"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <motion.div
            className="startup-splash-content"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <motion.img
              className="startup-splash-logo"
              src={asset("/icon.png")}
              alt=""
              width="72"
              height="72"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            />
            <p className="startup-splash-name">
              Cash<span className="accent">Pocket</span>
            </p>
            <div className="startup-splash-progress" aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.9, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
