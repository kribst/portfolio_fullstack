import Navbar from "./components/Navbar/Navbar";
import HeaderCV from "./components/HeaderCV/HeaderCV";
import Experience from "./components/Experience/Experience";
import SectionTitle from "./components/SectionTitle/SectionTitle";
import Footer from "./components/Footer/Footer";
import About from "./pages/About/About";
import styles from "./App.module.css";

function App() {
  const isAboutPage = window.location.pathname === "/about";

  if (isAboutPage) {
    return <About />;
  }

  return (
    <div className={styles.appShell}>
      <Navbar />
      <HeaderCV />
      <SectionTitle />
      <Experience />
      <Footer />
    </div>
  );
}

export default App;
