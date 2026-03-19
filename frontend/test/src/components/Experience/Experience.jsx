import { useEffect, useState } from "react";
import { api } from "../../api/client";
import styles from "./Experience.module.css";

const formatDate = (value) => {
  if (!value) {
    return "Aujourd’hui";
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
};

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await api.get("/api/experiences/");
        setExperiences(response.data);
      } catch (err) {
        console.error("Erreur lors du chargement des expériences :", err);
        setError("Impossible de charger les expériences.");
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  if (loading) {
    return <div className={styles.container}>Chargement des expériences...</div>;
  }

  if (error) {
    return <div className={styles.container}>{error}</div>;
  }

  return (
    <>
      {experiences.map((experience) => (
        <div className={styles.container} key={experience.id}>
          <div className={styles.left}>
            <p className={styles.date}>
              {formatDate(experience.date_debut)} – {formatDate(experience.date_fin)}
            </p>
            <p className={styles.location}>{experience.lieu}</p>
          </div>

          <div className={styles.right}>
            <h3 className={styles.title}>{experience.titre}</h3>
            <h4 className={styles.company}>{experience.entreprise}</h4>

            {experience.taches.length > 0 && (
              <p className={styles.mission}>MISSION :</p>
            )}

            {experience.taches.map((tache) => (
              <div key={tache.id} className={styles.taskBlock}>
                <p className={styles.description}>{tache.titre_de_la_mission}</p>

                <ul className={styles.list}>
                  <li>{tache.contenu}</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default Experience;
