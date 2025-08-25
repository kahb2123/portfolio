import styles from './Skills.module.css'

const Skills = () => {
  const technicalSkills = [
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Node.js/Express', level: 75 },
    { name: 'Network Configuration', level: 85 },
    { name: 'Packet Tracer', level: 90 },
    { name: 'Electrical Circuit Design', level: 80 },
  ]

  return (
    <section id="skills" className={styles.section}>
      <h2 className={styles.sectionTitle}>My Skills</h2>
      
      <div className={styles.grid}>
        <div className={styles.column}>
          <h3 className={styles.subtitle}>Technical Skills</h3>
          <div className={styles.skillsContainer}>
            {technicalSkills.map((skill, index) => (
              <div key={index} className={styles.skillItem}>
                <div className={styles.skillInfo}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillPercent}>{skill.level}%</span>
                </div>
                <div className={styles.skillBar}>
                  <div 
                    className={styles.skillProgress} 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className={styles.column}>
          <h3 className={styles.subtitle}>Professional Skills</h3>
          <div className={styles.professionalGrid}>
            <div className={styles.professionalCard}>
              <div className={styles.cardIcon}>📊</div>
              <h4 className={styles.cardTitle}>Project Management</h4>
              <p className={styles.cardText}>Led multiple projects from conception to completion with successful outcomes.</p>
            </div>
            
            <div className={styles.professionalCard}>
              <div className={styles.cardIcon}>👥</div>
              <h4 className={styles.cardTitle}>Team Collaboration</h4>
              <p className={styles.cardText}>Effective at working in multidisciplinary teams to achieve common goals.</p>
            </div>
            
            <div className={styles.professionalCard}>
              <div className={styles.cardIcon}>🔍</div>
              <h4 className={styles.cardTitle}>Problem Solving</h4>
              <p className={styles.cardText}>Strong analytical skills to troubleshoot and solve complex technical problems.</p>
            </div>
            
            <div className={styles.professionalCard}>
              <div className={styles.cardIcon}>📝</div>
              <h4 className={styles.cardTitle}>Technical Documentation</h4>
              <p className={styles.cardText}>Ability to create clear and concise technical documentation and reports.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills