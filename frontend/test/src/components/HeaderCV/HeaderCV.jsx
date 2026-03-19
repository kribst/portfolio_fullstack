import { useState, useEffect } from "react";
import styles from "./HeaderCV.module.css";
import { api } from "../../api/client";
import { apiBaseUrl } from "../../runtimeConfig";
import profil from "../../assets/profil.jpg";

const HeaderCV = () => {
  const [profilData, setProfilData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const response = await api.get("/api/profil/");
        setProfilData(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Erreur lors du chargement du profil:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProfil();
  }, []);

  if (loading) {
    return <div className={styles.container}>Chargement...</div>;
  }

  if (error) {
    return <div className={styles.container}>Erreur: {error}</div>;
  }

  if (!profilData) {
    return <div className={styles.container}>Aucune donnée trouvée</div>;
  }

  // Formater les numéros de téléphone
  const phones = profilData.telephones || [];
  const phoneNumbers = phones.map((p) => p.numero).join(" / ");

  // Construire l'URL complète de la photo
  const photoUrl = profilData.photo 
    ? `${apiBaseUrl()}${profilData.photo}` 
    : profil;

  return (
    <div className={styles.container}>

      {/* Image */}
      <div className={styles.left}>
        <img 
          src={photoUrl} 
          alt="profil" 
          className={styles.image} 
        />
      </div>

      {/* Centre */}
      <div className={styles.center}>
        <h1 className={styles.name}>
          {profilData.nom_complet}
        </h1>
        <h2 className={styles.title}>
          {profilData.profession}
        </h2>
        <p className={styles.quote}>
          "{profilData.slogan}"
        </p>
      </div>

      {/* Droite */}
      <div className={styles.right}>
        <p><strong>Etat civil :</strong> {profilData.etat_civil_display}</p>
        <p><strong>Nationalité :</strong> {profilData.nationalite}</p>
        <p><strong>Age :</strong> {profilData.age} ans</p>
        <p><strong>Téléphones :</strong><br />{phoneNumbers}</p>
        <p><strong>Email :</strong> {profilData.email}</p>
        <p><strong>FNE code :</strong> {profilData.fne_code}</p>
      </div>
    </div>
  );
};

export default HeaderCV;
