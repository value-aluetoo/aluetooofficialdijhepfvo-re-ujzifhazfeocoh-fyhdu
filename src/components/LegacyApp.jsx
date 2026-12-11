import { useEffect, useRef, useState } from "react";
import styles from "./LegacyApp.module.css";

const BASE = import.meta.env.BASE_URL;

function loadScript(source, inlineCode = "") {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    if (source) {
      script.src = source;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Impossible de charger le script : ${source}`));
    } else {
      script.textContent = inlineCode;
      resolve();
    }
    document.body.appendChild(script);
    if (!source) resolve();
  });
}

export default function LegacyApp() {
  const mountRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function mountLegacyInterface() {
      if (window.__aluetooLegacyBooted) return;
      try {
        const response = await fetch(`${BASE}legacy/index.html`);
        if (!response.ok) throw new Error("Impossible de charger l’interface Aluetoo.");
        const html = await response.text();
        const parsed = new DOMParser().parseFromString(html, "text/html");
        if (cancelled || !mountRef.current) return;

        document.body.className = parsed.body.className;
        mountRef.current.innerHTML = parsed.body.innerHTML.replace(
          /<script\b[^>]*>[\s\S]*?<\/script>/gi,
          ""
        );

        for (const link of parsed.head.querySelectorAll('link[rel="stylesheet"]')) {
          const href = link.getAttribute("href");
          if (!href) continue;
          const stylesheet = document.createElement("link");
          stylesheet.rel = "stylesheet";
          stylesheet.href = href.startsWith("http") ? href : `${BASE}legacy/${href.replace(/^\.\//, "")}`;
          document.head.appendChild(stylesheet);
        }

        for (const script of parsed.head.querySelectorAll("script")) {
          const source = script.getAttribute("src");
          if (source) {
            await loadScript(source);
          } else if (script.textContent.trim()) {
            await loadScript("", script.textContent);
          }
          if (cancelled) return;
        }

        await loadScript(`${BASE}legacy/legacy.js`);
        if (cancelled) return;
        window.__aluetooLegacyBooted = true;
        document.dispatchEvent(new Event("DOMContentLoaded"));
      } catch (mountError) {
        if (!cancelled) setError(mountError.message || "Erreur de chargement.");
      }
    }

    mountLegacyInterface();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className={styles.mount} ref={mountRef}>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </div>
  );
}
