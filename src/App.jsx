/**
 * Root composition: Layout provides header/footer shell, LandingPage provides main content.
 * Keeps App minimal so adding more routes or providers later is straightforward.
 */
import Layout from './components/layout/Layout'
import LandingPage from './pages/LandingPage'

function App() {
  return (
    <Layout>
      <LandingPage />
    </Layout>
  )
}

export default App
