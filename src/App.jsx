import Header from './components/Header'
import Hero from './components/Hero'
import QuemSomos from './components/QuemSomos'
import Dancas from './components/Dancas'
import Contato from './components/Contato'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-pink-100/80">
      <Header />
      <main>
        <Hero />
        <QuemSomos />
        <Dancas />
        <Contato />
      </main>
      <Footer />
    </div>
  )
}

export default App
