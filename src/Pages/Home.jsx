import ContentSection from "../Components/ContentSection";
import styles from "./Home.module.css";
import Orkestr from "../assets/orkestr.png";
import PhotoGallery from "../Components/PhotoGallery";
import HeroSection from "../Components/HeroSection";
import Hero2Section from "../Components/Hero2Section";
import CulturalSection from "../Components/CulturalSection";
import WorldWide from "../Components/WorlWide";
import MapSection from "../Components/MapSection";
import BabaSection from "../Components/BabaSection";

export default function Home() {
    return (
        <>
            <HeroSection />
            <section className={styles.content}>
            <ContentSection />
            </section>  
            <Hero2Section />

            <CulturalSection />

            <WorldWide />

            <PhotoGallery />

            <MapSection />

            <BabaSection />

        </>
    )
}