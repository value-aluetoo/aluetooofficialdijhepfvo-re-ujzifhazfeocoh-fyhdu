import styles from "./LegacyApp.module.css";

export default function LegacyApp() {
  return (
    <iframe
      className={styles.frame}
      src="./legacy/index.html"
      title="Application Aluetoo"
      allow="clipboard-read; clipboard-write"
    />
  );
}