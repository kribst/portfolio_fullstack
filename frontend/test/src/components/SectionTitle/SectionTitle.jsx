import styles from "./SectionTitle.module.css";

const SectionTitle = ({ title }) => {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>EXPÉRIENCES PROFESSIONNELLES</h2>
      <div className={styles.line}></div>
    </div>
  );
};

export default SectionTitle;