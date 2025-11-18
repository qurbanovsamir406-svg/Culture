import styles from "./BabaSection.module.css";
import baba from "../assets/baba.jpg";

export default function BabaSection () {
    return (
        <section className={styles.babasection}>

            <div className={styles.imgbaba}>
                <img className={styles.baba} src={baba} alt="baba" loading="lazy"/>
                <div className={styles.textSide}>

                <div className={styles.textcontainer}>
                    <h2 className={styles.babaText1}>
                    <span className={styles.babaspan}>"</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Mahnı, musiqi qədər,
                        incəsənət, mədəniyyət qədər insanları bir-birinə heç nə bağlamır.
                    </h2>
                    <h3 className={styles.babaText2}>
                        Ümummilli lider Heydər Əliyevin mədəniyyətə verdiyi önəm, diqqət və
                        qayğı sayəsində <br /> bu gün mədəniyyətimiz dünya miqyasında tanınır.
                    </h3>
                </div>

                <div className={styles.nameBox}>
                    <h2 className={styles.babaText3}>HEYDƏR ƏLİYEV</h2>
                    <h3 className={styles.babaText4}>Ümummilli lider</h3>
                </div>
                </div>
            </div>
        </section>
    )
}