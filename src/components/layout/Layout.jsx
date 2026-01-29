/**
 * Layout wraps all page content and ensures a consistent shell:
 * header (with nav), main content area, and footer.
 * Children (e.g. LandingPage) are rendered inside <main>.
 */
import Header from '../Header'
import Footer from '../Footer'
import styles from './Layout.module.css'

function Layout({ children }) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
