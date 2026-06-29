import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import VakifSenedi from './components/VakifSenedi'
import Amaclar from './components/Amaclar'
import Iletisim from './components/Iletisim'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      {/* Header her sayfada en üstte sabit kalır */}
      <Header />
      
      <Routes>
        {/* ANA SAYFA ROTASI: Hero sadece buradayken görünür */}
        <Route path="/" element={
          <>
            <Hero />
            <Iletisim />
          </>
        } />
        
        {/* VAKIF SENEDİ ROTASI: Tıklanınca Hero gider, sadece bu sayfa gelir */}
        <Route path="/vakif-senedi" element={<VakifSenedi />} />
        
        {/* AMAÇLAR ROTASI: Tıklanınca Hero gider, sadece bu sayfa gelir */}
        <Route path="/amaclar" element={<Amaclar />} />
      </Routes>
    </Router>
  )
}

export default App