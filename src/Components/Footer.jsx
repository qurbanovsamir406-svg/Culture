import styles from "./footer.module.css";
import vector from "../assets/Vector.svg";
import elcilogo from "../assets/elcilogo.svg";
import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import linkedln from "../assets/linkedln.png";
import youtube from "../assets/youtube.png";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.vectorWrapper}>
                <img src={vector} alt="vector" className={styles.vector}/>
            </div>

            <div className={styles.logoContainer}>
                <div className={styles.logoRow}>
                    <img src={elcilogo} alt="elcilogo" className={styles.elcilogo}/>
                    <h1>Mədəniyyət <br/>Elçiləri</h1>
                </div>

                <div className={styles.logoText2}>
                    <h2>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h2>
                </div>
            </div>

            <div className={styles.social}>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                <img src={instagram} alt="instagram" className={styles.instagram}/>
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="nooper noreferrer">
                <img src={facebook} alt="facebook" className={styles.facebook}/>
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                <img src={linkedln} alt="linkedln" className={styles.linkedln}/>
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
                <img src={youtube} alt="youtube" className={styles.youtube}/>
                </a>
            </div>
            
            <div className={styles.footerContainer}>
    {/* About Column */}
    <div className={styles.footerColumn}>
      <h4>ABOUT</h4>
      <ul>
        <li><a href="#">Features</a></li>
        <li><a href="#">Integrations</a></li>
        <li><a href="#">Pricing</a></li>
      </ul>
    </div>

    {/* News Column */}
    <div className={styles.footerColumn}>
      <h4>NEWS</h4>
      <ul>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Press</a></li>
        <li><a href="#">Events</a></li>
      </ul>
    </div>

    {/* Services Column */}
    <div className={styles.footerColumn}>
      <h4>SERVICES</h4>
      <ul>
        <li><a href="#">Consulting</a></li>
        <li><a href="#">Support</a></li>
        <li><a href="#">Training</a></li>
      </ul>
    </div>

    {/* Other Column */}
    <div className={styles.footerColumn}>
      <h4>OTHER</h4>
      <ul>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms & Conditions</a></li>
        <li><a href="#">Cookie Policy</a></li>
      </ul>
    </div>
  </div>
           
            <div className={styles.line}>
                <div>
                    <p>© 2025 Azerbaijan Culture Center Portal. All rights reserved</p>
                </div>
                <div className={styles.line2}>
                    <p>Privacy Policy</p>
                    <p>Terms & Conditions</p>
                    <p>Cookie Policy</p>
                </div>
            </div>
        </footer>
    );
}
