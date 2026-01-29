/**
 * Features section: three feature cards.
 * Data is defined at the top and mapped over for rendering; keeps content and structure separate.
 */
import styles from './Features.module.css'

const FEATURES = [
  {
    id: '1',
    title: 'Fast & Reliable',
    description: 'Built with Vite and React for instant dev feedback and optimized production builds.',
    icon: '⚡',
  },
  {
    id: '2',
    title: 'Accessible by Default',
    description: 'Semantic HTML, ARIA where needed, and keyboard-friendly navigation.',
    icon: '♿',
  },
  {
    id: '3',
    title: 'Easy to Deploy',
    description: 'Static output ready for Vercel, Netlify, or any static host. No server required.',
    icon: '🚀',
  },
]

function Features() {
  return (
    <section className={styles.features} aria-labelledby="features-heading">
      <div className={styles.container}>
        <h2 id="features-heading" className={styles.heading}>Why Choose Us</h2>
        <ul className={styles.grid}>
          {FEATURES.map((feature) => (
            <li key={feature.id} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">{feature.icon}</span>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Features
