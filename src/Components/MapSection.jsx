import styles from "./MapSection.module.css";
import mapbase from "../assets/mapbase.png";

export default function MapSection () {
    return (
        <section className={styles.mapsection}>
            <div className={styles.mapText}>
                <h2 className={styles.newsTitle}>CULTURAL AMBASSADOR <br /> AROUND <span className={styles.newsTitle2}>THE WORLD</span></h2>
            </div>
            <div className={styles.map}>
                <img className={styles.mapbase} src={mapbase} alt="mapbase" />
            </div>
            <div className={styles.mapText2}>
                <p className={styles.newsText2}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the <br /> industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and <br />scrambled it to make a type specimen book.</p>
            </div>
        </section>
    )
}