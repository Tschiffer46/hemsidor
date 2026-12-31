import Nav from './components/Nav'
import Hero from './components/Hero'
import Erbjudande from './components/Erbjudande'
import HurFungerar from './components/HurFungerar'
import VarforOss from './components/VarforOss'
import OmOss from './components/OmOss'
import Referenser from './components/Referenser'
import Kontakt from './components/Kontakt'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <a className="skip" href="#innehall">Hoppa till innehållet</a>
      <Nav />
      <main id="innehall">
        <Hero />
        <Erbjudande />
        <HurFungerar />
        <VarforOss />
        <Referenser />
        <OmOss />
        <Kontakt />
      </main>
      <Footer />
    </>
  )
}

export default App
