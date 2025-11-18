import React, { useState } from "react";
import styles from "./PhotoGallery.module.css";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";
import img5 from "../assets/img5.webp";
import img6 from "../assets/img6.webp";
import img7 from "../assets/img7.webp";
import img8 from "../assets/img8.webp";
import GalleryImage from "./GalleryImage"; // aşağıda yaratdığımız komponent

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [animationKey, setAnimationKey] = useState(0);

  const images = [
    { src: img1, category: "Music" },
    { src: img2, category: "Artist" },
    { src: img3, category: "Pianist" },
    { src: img4, category: "Singer" },
    { src: img5, category: "Music" },
    { src: img6, category: "Artist" },
    { src: img7, category: "Pianist" },
    { src: img8, category: "Singer" },
  ];

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <section className={styles.gallerySection}>
      <div className={styles.galleryHeader}>
        <h2>PHOTO <span className={styles.span}>GALLERY</span></h2>
        <div className={styles.filters}>
          {["All", "Music", "Artist", "Pianist", "Singer"].map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={activeCategory === category ? styles.active : undefined}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.mosaic} key={animationKey}>
        <div className={styles.column}>
          <div className={styles.topRow}>
            <div className={styles.smallColumn}>
              <GalleryImage src={filteredImages[0]?.src} delay={0} size="small" />
              <GalleryImage src={filteredImages[1]?.src} delay={0} size="small" />
            </div>
            <div className={styles.largeColumn}>
              <GalleryImage src={filteredImages[2]?.src} delay={0} size="large" />
            </div>
          </div>
          <div className={styles.fullWidthColumn}>
            <GalleryImage src={filteredImages[3]?.src} delay={0} size="fullWidth" />
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.topRow}>
            <div className={styles.smallColumn}>
              <GalleryImage src={filteredImages[4]?.src} delay={0} size="small" />
              <GalleryImage src={filteredImages[5]?.src} delay={0} size="small" />
            </div>
            <div className={styles.largeColumn}>
              <GalleryImage src={filteredImages[6]?.src} delay={0} size="large" />
            </div>
          </div>
          <div className={styles.fullWidthColumn}>
            <GalleryImage src={filteredImages[7]?.src} delay={0} size="fullWidth" />
          </div>
        </div>
      </div>
    </section>
  );
}

