import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerInfo}>
            <a href="#" className={styles.footerLogo}>
              Kasshun<span className={styles.logoDot}>.</span>
            </a>
            <p className={styles.footerText}>Electrical Engineer & Web Developer</p>
          </div>
          
          <div className={styles.footerLinks}>
            <a href="https://www.linkedin.com/in/kassahun-assabe-8912b2343" className={styles.footerLink}>LinkedIn</a>
            <a href="https://github.com/kahb2123" className={styles.footerLink}>GitHub</a>
            <a href="https://t.me/kahb_21" className={styles.footerLink}>Telegram</a>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Kasshun Assabe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer