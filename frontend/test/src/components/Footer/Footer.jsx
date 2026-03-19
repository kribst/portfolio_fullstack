import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { apiBaseUrl } from "../../runtimeConfig";
import styles from "./Footer.module.css";
import linkedin from "../../assets/linkedin.png";

const Footer = () => {
  const [profilData, setProfilData] = useState(null);

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const response = await api.get("/api/profil/");
        setProfilData(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement du profil dans le footer :", error);
      }
    };

    fetchProfil();
  }, []);

  const photoUrl = profilData?.photo_footer
    ? `${apiBaseUrl()}${profilData.photo_footer}`
    : linkedin;

  const phones = profilData?.telephones?.map((telephone) => telephone.numero).join(" / ") || "Téléphone";
  const primaryPhone = profilData?.telephones?.[0]?.numero;

  return (
    <footer className={styles.footer}>
      <div className={styles.banner}>
        <div className={styles.overlay} />
        <h2 className={styles.title}>
          LE RÉSEAU ET LE CODE, <br />
          C&apos;EST MA VIE
        </h2>
        <button
          className={styles.cta}
          type="button"
          onClick={() => {
            if (primaryPhone) {
              window.location.href = `tel:${primaryPhone}`;
            }
          }}
        >
          Me contacter
        </button>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.avatarWrapper}>
          <img src={photoUrl} alt="profil" className={styles.avatar} />
        </div>

        <div className={styles.contactStrip}>
          <span>{profilData?.nom_complet || "Nom"}</span>
          <span>{phones}</span>
          <span>{profilData?.email || "Email"}</span>
          <span>{profilData?.nationalite || "Adresse"}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
