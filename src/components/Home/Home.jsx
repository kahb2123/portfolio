import React, { useState, useEffect } from 'react';
import styles from './Home.module.css';
import image1 from '../../assets/images/home1.jpg';
// import image2 from '../../assets/images/home2.jpg';
// import image3 from '../../assets/images/home3.jpg';
// import image4 from '../../assets/images/home4.jpg';

const Home = () => {
  const images = [image1];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section id="home" className={styles.homeSection}>
      {/* Static Header Section */}
      <div className={styles.heroContent}>
        <h1 className={styles.heading}>I'am Kassahun Assabe</h1>
        <p className={styles.subtitle}>Electrical Engineer & Web Developer</p>
      </div>

      {/* Image Carousel */}
      <div className={styles.carouselContainer}>
        <div className={styles.carouselTrack}>
          {images.map((img, index) => (
            <div
              key={index}
              className={`${styles.carouselSlide} ${
                index === currentSlide ? styles.activeSlide : ''
              }`}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={img}
                  alt={`Professional Project ${index + 1}`}
                  className={styles.carouselImage}
                />
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Home;