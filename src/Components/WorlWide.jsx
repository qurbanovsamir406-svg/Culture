import styles from "./WorlWide.module.css";

export default function WorldWide () {
    return (
        <section className={styles.worldwide}>
        
                        <div className={styles.worldwideText}>
                            <h1 className={styles.worldwideTitle}>AZERBAIJANI CULTURE IS REPRESENTED <span className={styles.worldwideTitle2}>WORLDWIDE</span></h1>
                        </div>
        
                        <div className={styles.video}>
                            <iframe
                                className={styles.videoWrapper}
                                src="https://www.youtube.com/embed/ASS03rOVIck"
                                allowFullScreen
                            ></iframe>
                        </div>
        
                        <div className={styles.worldwideText2}>
                            <h2>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</h2>
                        </div>
        
                    </section>
        
    )
}