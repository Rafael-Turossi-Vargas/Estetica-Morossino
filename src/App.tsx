import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { IntroScreen } from './components/IntroScreen'
import Home from './pages/Home'
import { PrivacyPolicy } from './pages/PrivacyPolicy'

function App() {
  const [showPrivacy, setShowPrivacy] = useState(false)

  useEffect(() => {
    const check = () => setShowPrivacy(window.location.hash === '#privacidade')
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [])

  const closePrivacy = () => {
    window.location.hash = ''
    setShowPrivacy(false)
  }

  return (
    <>
      <IntroScreen />
      <Home />
      <AnimatePresence>
        {showPrivacy && <PrivacyPolicy onClose={closePrivacy} />}
      </AnimatePresence>
    </>
  )
}

export default App
