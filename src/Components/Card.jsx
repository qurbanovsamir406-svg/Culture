import { useEffect, useRef, useState } from "react";
import styles from "./CulturalSection.module.css";

export default function Card({ img, name, art, delay, height }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(currentRef);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={styles.card}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      <img 
        src={img} 
        alt={name} 
        loading="lazy"
        style={{ height: `${height}px` }}
      />
      <h3 className={styles.Imgname}>{name}</h3>
      <h3 className={styles.Imgart}>{art}</h3>
    </div>
  );
}