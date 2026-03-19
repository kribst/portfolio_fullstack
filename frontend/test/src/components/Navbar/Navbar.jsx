import styles from './Navbar.module.css'

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <ul className={styles.navList}>
          <li>
            <a href="/" className={styles.navLink}>Accueil</a>
          </li>
          <li>
            <a href="/about" className={styles.navLink}>À propos</a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar