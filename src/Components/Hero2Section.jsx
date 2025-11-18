import styles from "./Hero2Section.module.css";
import arrov from "../assets/arrov.png";

export default function Hero2Section() {
    return (
        <section className={styles.hero2}>
                <div className={styles.bg}></div>
                    <div className={styles.overlay2}>
                    <h2 className={styles.contentTitle3}>AMBASSADORS OF <br /> AZERBAIJAN</h2>
                    <p className={styles.contentText2}>
                    In urban areas, maximizing space is key. Discover practical tips for making the most of compact spaces while maintaining style and comfort. In urban areas, maximizing space is key. Discover practical tips for making the most of compact spaces while maintaining style and comfort.
                    </p>
                    <div className={styles.more}>
                    <h3 className={styles.info}>More info</h3>
                    <img className={styles.arrov} src={arrov} alt="arrov" />
                    </div>
                </div>
        </section>
    )
}