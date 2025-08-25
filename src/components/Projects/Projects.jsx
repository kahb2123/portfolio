import React, { useState } from 'react';
import styles from './Projects.module.css';

// Import your project screenshots
import appleScreenshot from '../../assets/projects/apple.png';
import netflixScreenshot from '../../assets/projects/netflix.png';
import ecommerceScreenshot from '../../assets/projects/ecommerce.png';
import amazonScreenshot from '../../assets/projects/amazon.png';
import networkScreenshot from '../../assets/projects/network.png';
import finalYearScreenshot from '../../assets/projects/final-year.png';

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const webProjects = [
    {
      title: 'Apple Website Clone',
      description: 'A responsive clone of the Apple website homepage built with React and CSS.',
      tags: ['HTML', 'CSS', 'Responsive Design'],
      screenshot: appleScreenshot,
      link: '#',
      github: 'https://github.com/kahb2123/Applewebsiteclone'
    },
    {
      title: 'Netflix Clone',
      description: 'A Netflix-inspired streaming platform with movie listings and trailers.',
      tags: ['React', 'CSS', 'API Integration'],
      screenshot: netflixScreenshot,
      link: 'https://kahb2123.github.io/netflixclone/',
      github: 'https://github.com/kahb2123/Netflix-Clone'
    },
    {
      title: 'E-commerce Website',
      description: 'Full-featured online store with product listings, cart, and checkout.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      screenshot: ecommerceScreenshot,
      link: '#',
      github: 'https://github.com/kahb2123/Ecommerce-Wbesite'
    },
    {
      title: 'Amazon Clone',
      description: 'An Amazon-like e-commerce platform with user authentication.',
      tags: ['React', 'Firebase', 'Stripe API'],
      screenshot: amazonScreenshot,
      link: '#',
      github: 'https://github.com/kahb2123/Amazon-clone'
    }
  ];

  const engineeringProjects = [
    {
      title: 'Network Design with Packet Tracer',
      description: 'Designed and simulated a complex enterprise network infrastructure.',
      tags: ['Cisco Packet Tracer', 'Network Configuration', 'Routing Protocols'],
      screenshot: networkScreenshot,
      link: 'https://drive.google.com/file/d/12mKhNQcY0luUlPPk9n_DSSFpn4qK1pBQ/view?usp=drive_link'
    },
    {
      title: 'Final Year Project',
      description: 'Developed an innovative electrical engineering solution for smart systems.',
      tags: ['Circuit Design', 'PCB Layout', 'Embedded Systems'],
      screenshot: finalYearScreenshot,
      link: 'https://drive.google.com/file/d/1r1vwJEzWzoYhfyann9XuKId9spC3DB_G/view?usp=drive_link'
    }
  ];

  return (
    <section id="projects" className={styles.section}>
      <h2 className={styles.sectionTitle}>My Projects</h2>
      
      <div className={styles.projectsSection}>
        <h3 className={styles.subtitle}>Web Development</h3>
        <div className={styles.projectsGrid}>
          {webProjects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div 
                className={styles.projectImageContainer}
                onClick={() => setSelectedImage(project.screenshot)}
              >
                <img 
                  src={project.screenshot} 
                  alt={`${project.title} screenshot`} 
                  className={styles.projectImage}
                  loading="lazy"
                />
                <div className={styles.imageOverlay}>
                  <span className={styles.viewText}>Click to enlarge</span>
                </div>
              </div>
              <div className={styles.projectContent}>
                <h4 className={styles.projectTitle}>{project.title}</h4>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.tagsContainer}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <div className={styles.buttonGroup}>
                  {project.github && (
                    <a href={project.github} className={styles.githubButton} target="_blank" rel="noopener noreferrer">
                      View Code
                    </a>
                  )}
                  <a href={project.link} className={styles.projectButton}>
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className={styles.projectsSection}>
        <h3 className={styles.subtitle}>Electrical Engineering</h3>
        <div className={styles.projectsGrid}>
          {engineeringProjects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div 
                className={styles.projectImageContainer}
                onClick={() => setSelectedImage(project.screenshot)}
              >
                <img 
                  src={project.screenshot} 
                  alt={`${project.title} screenshot`} 
                  className={styles.projectImage}
                  loading="lazy"
                />
                <div className={styles.imageOverlay}>
                  <span className={styles.viewText}>Click to enlarge</span>
                </div>
              </div>
              <div className={styles.projectContent}>
                <h4 className={styles.projectTitle}>{project.title}</h4>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.tagsContainer}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <a href={project.link} className={styles.projectButton}>
                  View Details
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className={styles.modalOverlay} onClick={() => setSelectedImage(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <img 
              src={selectedImage} 
              alt="Enlarged preview" 
              className={styles.modalImage}
            />
            <button 
              className={styles.closeButton}
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;