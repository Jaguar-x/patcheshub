import styles from "./review-widgets.module.css";

export function ReviewWidgets() {
  return (
    <ul className={styles.widgets} aria-label="Sample review widgets">
      {["Trustpilot", "REVIEWS.io"].map((name) => (
        <li key={name} className={styles.card}>
          <strong className={styles.brand}>
            <span className={name === "Trustpilot" ? styles.trustpilot : styles.reviews} aria-hidden="true">★</span>
            {name}
          </strong>
          <span className={styles.rating}>
            <span className={styles.stars} aria-hidden="true">★★★★★</span>
            <strong aria-label="Sample rating: 5 out of 5">5.0</strong>
          </span>
          <span className={styles.label}>Sample widget</span>
        </li>
      ))}
    </ul>
  );
}
