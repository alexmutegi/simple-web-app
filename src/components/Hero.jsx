/**
 * Hero section: headline, subheadline, and primary CTA.
 * CTA links to #contact so users can scroll to the contact form.
 */
import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.headline}>Build Something Great</h1>
        <p className={styles.subheadline}>
          We help startups launch faster with clean, modern web experiences.
          No fluff—just solid foundations.
        </p>
        <a href="#contact" className={styles.cta}>
          Get Started
        </a>
      </div>
    </section>
  )
}

export default Hero
