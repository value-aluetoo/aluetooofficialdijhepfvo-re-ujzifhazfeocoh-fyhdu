import LegacyApp from "./components/LegacyApp.jsx";
import styles from "./App.module.css";

export default function App() {
  return (
    <main className={styles.app}>
      <LegacyApp />
    </main>
  );
}