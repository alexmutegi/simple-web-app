/**
 * LandingPage composes all main sections in order.
 * Section IDs (#home, #about, #contact) support anchor navigation from the header.
 * Header and footer are provided by Layout; this component only renders main content.
 */
import Hero from '../components/Hero'
import Features from '../components/Features'
import About from '../components/About'
import ContactForm from '../components/ContactForm'
import styles from './LandingPage.module.css'

function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
        <div className={styles.container}>
          <h2 id="contact-heading" className={styles.heading}>Contact Us</h2>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

export default LandingPage
