import styles from "./CulturalSection.module.css";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";
import img5 from "../assets/img5.webp";
import img6 from "../assets/img6.webp";
import img7 from "../assets/img7.webp";
import img8 from "../assets/img8.webp";
import Card from "./Card.jsx";

export default function CulturalSection() {
    return (
        <section className={styles.cultural}>
            <div className={styles.culturalText}>
                <h2 className={styles.culturalTitle}>
                    CULTURAL <span className={styles.culturalTitle2}>AMBASSADORS</span>
                </h2>
                <p className={styles.culturalText2}>
                    In urban areas, maximizing space is key. Discover practical tips 
                    for making the most of compact spaces while maintaining style and comfort.
                </p>
            </div>

            <div className={styles.sectionImg}>
                <div className={styles.gridImg}>
                    <Card img={img1} name="JUDY FOX" art="Pianist" delay={0} height={350} />
                    <Card img={img2} name="BESSIE JANE" art="Pianist" delay={0.1} height={450} />
                    <Card img={img3} name="DARLENE ROBERTSON" art="Art designer" delay={0.2} height={500} />
                    <Card img={img4} name="ANNETTE WHITE" art="Guitarist" delay={0.3} height={350} />
                    <Card img={img5} name="LESLIE KNOPE" art="Pianist" delay={0.4} height={250} />
                    <Card img={img6} name="JEROME MILLER" art="Guitarist" delay={0.5} height={510} />
                    <Card img={img7} name="ROSE MONROE" art="Pianist" delay={0.6} height={350} />
                    <Card img={img8} name="PAUL SIMON" art="Artist" delay={0.7} height={440} />
                </div>
            </div>
        </section>
    );
}