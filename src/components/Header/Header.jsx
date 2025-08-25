import styles from './Header.module.css';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <header className={styles.header}>
      <home>
        <a href="#home" className={styles.navLink}>Home</a>
      </home>
      <nav className={styles.nav}>
        {/* <a href="#home" className={styles.navLink}>Home</a> */}
        <a href="#about" className={styles.navLink}>About</a>
        <a href="#skills" className={styles.navLink}>Skills</a>
        <a href="#projects" className={styles.navLink}>Projects</a>
        <a href="#contact" className={styles.navLink}>Contact</a>
      </nav>
      <button 
        onClick={() => setDarkMode(!darkMode)}
        className={styles.themeToggle}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    </header>
  );
};

export default Header;