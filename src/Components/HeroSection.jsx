import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return(
    <section className={styles.hero}>  
                <div className={styles.overlay}>
                    <h1 className={styles.title}>AZERBAIJANI CULTURAL <br /> AMBASSADORS</h1>
                    <p className={styles.subtitle}> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>
                </div>  
    </section>
  );
}
