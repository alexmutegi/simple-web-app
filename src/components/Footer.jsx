/**
 * Site footer: copyright (dynamic year) and placeholder social links.
 * Social links use href="#" as placeholders; replace with real URLs when available.
 */
import styles from './Footer.module.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <small className={styles.copyright}>
          &copy; {currentYear} StartupName. All rights reserved.
        </small>
        <ul className={styles.socialList} aria-label="Social links">
          <li>
            <a href="#" className={styles.socialLink} aria-label="Twitter (placeholder)">
              Twitter
            </a>
          </li>
          <li>
            <a href="#" className={styles.socialLink} aria-label="LinkedIn (placeholder)">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="#" className={styles.socialLink} aria-label="GitHub (placeholder)">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
