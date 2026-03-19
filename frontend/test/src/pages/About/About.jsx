import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./About.module.css";

const highlights = [
  {
    title: "Vision",
    text: "Je construis des interfaces modernes, performantes et accessibles, avec une attention particulière portée à l’expérience utilisateur, à la clarté visuelle et à la qualité du code.",
  },
  {
    title: "Approche",
    text: "Mon travail repose sur une méthode structurée : analyse du besoin, conception d’une solution durable, intégration soignée et amélioration continue pour obtenir un résultat professionnel.",
  },
  {
    title: "Valeur ajoutée",
    text: "J’aime relier design, logique métier et robustesse technique afin de créer des projets cohérents, élégants et réellement utiles au quotidien.",
  },
];

const About = () => {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.wrapper}>
        <section className={styles.hero}>
          <div className={styles.heroBadge}>À propos</div>
          <h1 className={styles.heroTitle}>Une passion pour le code, le design et les solutions utiles</h1>
          <p className={styles.heroText}>
            Développeur orienté interface et expérience utilisateur, je conçois des applications modernes avec une identité visuelle forte, une architecture claire et une attention constante portée aux détails.
          </p>
        </section>

        <section className={styles.grid}>
          {highlights.map((item) => (
            <article key={item.title} className={styles.card}>
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <p className={styles.cardText}>{item.text}</p>
            </article>
          ))}
        </section>

        <section className={styles.storySection}>
          <div className={styles.storyContent}>
            <h2 className={styles.sectionTitle}>Mon parcours</h2>
            <p className={styles.paragraph}>
              Je m’intéresse au développement web comme à un espace où la créativité rencontre la rigueur. Chaque projet est pour moi l’occasion de transformer une idée en interface concrète, fluide et agréable à utiliser.
            </p>
            <p className={styles.paragraph}>
              J’accorde une grande importance à la cohérence graphique, à la lisibilité du contenu et à la qualité technique. Mon objectif est de produire des solutions qui inspirent confiance, valorisent le contenu et s’adaptent naturellement à tous les écrans.
            </p>
          </div>

          <aside className={styles.sidePanel}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>UI</span>
              <span className={styles.metricLabel}>Interface moderne</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>UX</span>
              <span className={styles.metricLabel}>Expérience fluide</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>Code</span>
              <span className={styles.metricLabel}>Structure propre</span>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
