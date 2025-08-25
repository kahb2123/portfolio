import styles from './About.module.css'
import myPhoto from "../../assets/images/my1.jpg"

const About = () => {
  return (
    <section id="about" className={styles.section}>
      <h2 className={styles.sectionTitle}>About Me</h2>
      
      <div className={styles.grid}>
        <div className={styles.content}>
          <h3 className={styles.heading}>
            Hi, I'm <span className={styles.highlight}>Kasshun Assabe</span>
          </h3>
          <p className={styles.text}>
            I'm a passionate <span className={styles.bold}>Electrical Engineer</span> and <span className={styles.bold}>Web Developer</span> with expertise in both hardware and software domains.
          </p>
          <p className={styles.text}>
            With a strong foundation in electrical engineering and hands-on experience in web development, I bring a unique perspective to problem-solving that combines technical knowledge from both fields.
          </p>
          <div className={styles.buttonGroup}>
            <a href="#contact" className={styles.primaryBtn}>Contact Me</a>
            <a href="#projects" className={styles.secondaryBtn}>View Projects</a>
          </div>
        </div>
        
        <div className={styles.imageContainer}>
          <div className={styles.profileImage}>
            { <img src={myPhoto} alt="Your Name" /> }
            <span>Your Photo</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About