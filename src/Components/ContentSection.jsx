import { useEffect, useRef, useState } from "react";
import styles from "./content.module.css";

export default function ContentSection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // yalnız bir dəfə işləsin
        }
      },
      { threshold: 0.3 } // elementin 30%-i görünsə animasiya başlasın
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`${styles.content} ${styles.fadeUp} ${isVisible ? styles.visible : ""}`}
    >
      <h2 className={styles.contentTitle}>
        MINISTRY OF CULTURE OF THE REPUBLIC OF AZERBAIJAN <br />
        CULTURAL <span className={styles.contentTitle2}>AMBASSADORS OF AZERBAIJAN</span>
      </h2>
      <p className={styles.contentText}>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
        when an unknown printer took a galley of type and scrambled it to make a type specimen book.
      </p>
    </section>
  );
}
