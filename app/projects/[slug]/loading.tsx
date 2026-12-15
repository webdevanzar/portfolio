import styles from "./project.module.css";

export default function Loading() {
  return (
    <div className={styles.page} role="status">
      <div className={styles.content}>
        <p className={styles.navigation}>Loading project…</p>
      </div>
    </div>
  );
}
