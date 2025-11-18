import { useEffect, useRef, useState } from "react";
import styles from "./PhotoGallery.module.css";

export default function GalleryImage({ src, delay, size }) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <img
      ref={ref}
      src={src}
      alt=""
      className={`${styles.galleryImg} ${styles[size]} ${visible ? styles.visible : ""}`}
      style={{
        transitionDelay: `${delay}s`,
      }}
      loading="lazy"
    />
  );
}

