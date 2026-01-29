/**
 * About section: company description.
 * id="about" is the target for the header nav link (#about).
 */
import styles from './About.module.css'

function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className={styles.container}>
        <h2 id="about-heading" className={styles.heading}>About Us</h2>
        <p className={styles.text}>
          We are a small team focused on building clean, maintainable web applications.
          Our approach combines modern tooling with accessibility and performance best practices,
          so your product is ready for real users from day one.
        </p>
        <p className={styles.text}>
          Whether you need a landing page, a dashboard, or a full web app, we keep the code
          simple and the UX clear—no unnecessary complexity, no vendor lock-in.
        </p>
      </div>
    </section>
  )
}

export default About
