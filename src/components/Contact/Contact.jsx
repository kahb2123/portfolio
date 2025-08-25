import { useState } from 'react'
import styles from './Contact.module.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className={styles.section}>
      <h2 className={styles.sectionTitle}>Get In Touch</h2>
      
      <div className={styles.grid}>
        <div className={styles.infoColumn}>
          <h3 className={styles.subtitle}>Contact Information</h3>
          
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}>📧</div>
            <div>
              <h4 className={styles.contactTitle}>Email</h4>
              <p className={styles.contactText}>kasshunassabe@gmail.com</p>
            </div>
          </div>
          
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}>📱</div>
            <div>
              <h4 className={styles.contactTitle}>Phone</h4>
              <p className={styles.contactText}>+251923048392</p>
            </div>
          </div>
          
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}>📍</div>
            <div>
              <h4 className={styles.contactTitle}>Location</h4>
              <p className={styles.contactText}>Addis Ababa, Ethiopia</p>
            </div>
          </div>
          
          <div className={styles.socialSection}>
            <h4 className={styles.socialTitle}>Connect With Me</h4>
            <div className={styles.socialLinks}>
              <a href="https://www.linkedin.com/in/kassahun-assabe-8912b2343" className={styles.socialLink}>LinkedIn</a>
              <a href="https://github.com/kahb2123" className={styles.socialLink}>GitHub</a>
              <a href="https://t.me/kahb_21" className={styles.socialLink}>Telegram</a >
            </div>
          </div>
        </div>
        
        <div className={styles.formColumn}>
          <form onSubmit={handleSubmit} className={styles.contactForm}>
            <h3 className={styles.subtitle}>Send Me a Message</h3>
            
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.formLabel}>Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={styles.formInput}
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.formLabel}>Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.formInput}
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.formLabel}>Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className={styles.formTextarea}
                required
              ></textarea>
            </div>
            
            <button type="submit" className={styles.submitButton}>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact