import styles from "./Navbar.module.css";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/logo.png";
import arrov from "../assets/arrov.png";
import lang from "../assets/lang.png";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const currentLang = i18n.language || "az";
  const otherLang = currentLang === "az" ? "EN" : "AZ";

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangOpen(false);
    setMenuOpen(false);
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.link}>
        <img src={Logo} alt="logo" className={styles.logo} />
        <div className={styles.logoText}>
          Mədəniyyət <br /> Elçiləri
        </div>
      </Link>

      {/* HAMBURGER */}
      <div
        className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* NAVBAR */}
      <nav className={`${styles.navbar} ${menuOpen ? styles.activeMenu : ""}`}>
        <ul>
          <li><NavLink to="/" onClick={() => setMenuOpen(false)}>{t("home")}</NavLink></li>
          <li><NavLink to="/events" onClick={() => setMenuOpen(false)}>{t("events")}</NavLink></li>
          <li><NavLink to="/announcements" onClick={() => setMenuOpen(false)}>{t("announcements")}</NavLink></li>
          <li><NavLink to="/gallery" onClick={() => setMenuOpen(false)}>{t("gallery")}</NavLink></li>
          <li><NavLink to="/media" onClick={() => setMenuOpen(false)}>{t("media")}</NavLink></li>
          <li><NavLink to="/contactus" onClick={() => setMenuOpen(false)}>{t("contactus")}</NavLink></li>
        </ul>

        {/* Mobile üçün dil + sign in */}
        {isMobile && menuOpen && (
          
        <div className={styles.mobileRightSection}>
          <div 
            className={styles.langSwitch} 
            onClick={() => setLangOpen(!langOpen)}
          >
            <button className={styles.langBtn}>
              {currentLang.toUpperCase()} <img src={lang} alt="lang" className={styles.langIcon}/>
            </button>
            {langOpen && (
              <ul className={styles.langDropdown}>
                <li onClick={() => changeLanguage(otherLang.toLowerCase())}>{otherLang}</li>
              </ul>
            )}
          </div>         
          <div className={styles.login}>
            <button className={styles.logbtn}>
              Sign in <img src={arrov} alt="arrov" />
            </button>
          </div>
        </div>
        )}
      </nav>

      {/* Desktop rightSection */}
      <div className={styles.rightSection}>
        <div 
          className={styles.langSwitch} 
          onMouseEnter={() => setLangOpen(true)} 
          onMouseLeave={() => setLangOpen(false)}
        >
          <button className={styles.langBtn}>
            {currentLang.toUpperCase()} <img src={lang} alt="lang" />
          </button>
          {langOpen && (
            <ul className={styles.langDropdown}>
              <li onClick={() => changeLanguage(otherLang.toLowerCase())}>{otherLang}</li>
            </ul>
          )}
        </div>

        <div className={styles.login}>
          <button className={styles.logbtn}>
            Sign in <img src={arrov} alt="arrov" />
          </button>
        </div>
      </div>
    </header>
  );
}
