import { useState } from 'react'
import { Link } from 'react-router-dom' // Sayfa geçişleri için Link bileşenini ekledik
import { Compass, X } from 'lucide-react'
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import logo from '../images/logo.jpeg' 

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeMobileSub, setActiveMobileSub] = useState(null)

  const toggleMobileSub = (menu) => {
    if (activeMobileSub === menu) {
      setActiveMobileSub(null)
    } else {
      setActiveMobileSub(menu)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fafaf9]/90 backdrop-blur-md border-b border-stone-200/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
    {/* LOGO ALANI (Tam yuvarlak ve kusursuz yapıldı) */}
        <Link to="/" className="flex items-center space-x-4 text-left group focus:outline-none shrink-0" id="nav-logo">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-stone-100 flex items-center justify-center shadow-sm border border-stone-200 transition-all duration-300 group-hover:scale-105 shrink-0">
             <img 
               src={logo} 
               alt="Munzur Vakfı Logo" 
               className="w-full h-full object-cover" 
             /> 
          </div>
      <div className="flex flex-col justify-center max-w-[190px] sm:max-w-[260px] md:max-w-[340px] border-l border-stone-300/80 pl-3">
        {/* Mobilde Sadece Bu Görünür (Küçük Ekranlar İçin) */}
        <span className="block sm:hidden text-base font-serif font-black tracking-wide text-stone-950 leading-tight">
          Munzur Vakfı
        </span>

        {/* Tablet ve Masaüstünde Tam İsim Görünür */}
        <span className="hidden sm:block text-xs md:text-base font-serif font-bold tracking-wide text-stone-950 leading-tight">
          Munzur Kültürel ve Doğal Mirası Koruma Vakfı
        </span>
      </div>
        </Link>
        {/* MASAÜSTÜ NAVİGASYON */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-semibold text-stone-700 h-full">
          
          {/* ANASAYFA */}
          <Link to="/" className="hover:text-emerald-800 transition-colors py-2">ANASAYFA</Link>

          {/* HAKKIMIZDA */}
          <div className="relative group h-full flex items-center">
            <button className="hover:text-emerald-800 transition-colors py-2 focus:outline-none cursor-pointer">
              HAKKIMIZDA
            </button>
            <div className="absolute top-[75px] left-0 w-52 bg-[#fafaf9] border border-stone-200 rounded-md shadow-lg opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out flex flex-col py-2 z-50">
              <Link to="/amaclar" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">AMAÇLARIMIZ</Link>
              <Link to="/vakif-kuruculari" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">VAKIF KURUCULARI</Link>
              
              {/* Vakıf Senedi Linki */}
              <Link to="/vakif-senedi" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">VAKIF SENEDİ</Link>
              
              <Link to="/kvkk" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">KVKK</Link>
            </div>
          </div>

          {/* ÇALIŞMALARIMIZ */}
          <div className="relative group h-full flex items-center">
            <button className="hover:text-emerald-800 transition-colors py-2 focus:outline-none cursor-pointer">
              ÇALIŞMALARIMIZ
            </button>
            <div className="absolute top-[75px] left-0 w-52 bg-[#fafaf9] border border-stone-200 rounded-md shadow-lg opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out flex flex-col py-2 z-50">
              <Link to="/egitimler" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">EĞİTİMLER</Link>
              <Link to="/burslar" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">BURSLAR</Link>
              <Link to="/projeler" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">PROJELER</Link>
              <Link to="/munzur-akademi" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">MUNZUR AKADEMİ</Link>
            </div>
          </div>

          {/* YAYINLARIMIZ */}
          <div className="relative group h-full flex items-center">
            <button className="hover:text-emerald-800 transition-colors py-2 focus:outline-none cursor-pointer">
              YAYINLARIMIZ
            </button>
            <div className="absolute top-[75px] left-0 w-52 bg-[#fafaf9] border border-stone-200 rounded-md shadow-lg opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out flex flex-col py-2 z-50">
              <Link to="/raporlar" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">RAPORLAR</Link>
              <Link to="/yayinlar" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">YAYINLAR</Link>
              <Link to="/duyurular" className="px-4 py-2.5 text-stone-600 hover:bg-stone-100 hover:text-emerald-800 transition-colors text-sm tracking-wide">DUYURULAR</Link>
            </div>
          </div>

          {/* İLETİŞİM */}
          <div className="relative group h-full flex items-center">
            <button className="hover:text-emerald-800 transition-colors py-2 focus:outline-none cursor-pointer">
              İLETİŞİM
            </button>
            <div className="absolute top-[75px] right-0 md:left-0 w-72 bg-[#fafaf9] border border-stone-200 rounded-md shadow-lg opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out flex flex-col p-4 z-50 space-y-3 text-stone-600">
              <div>
                <span className="block text-[11px] font-bold text-[#b89b5e] tracking-wide mb-1">ADRES</span>
                <p className="text-xs leading-relaxed font-medium">
                  Güneykonak Köyü Küme Evleri No: 9/A Ovacık / Tunceli
                </p>
              </div>
              <div className="border-t border-stone-100 pt-2">
                <span className="block text-[11px] font-bold text-[#b89b5e] tracking-wide mb-1">E-POSTA</span>
                <a href="mailto:info@munzurvakfi.com" className="text-xs font-medium hover:text-emerald-800 transition-colors">
                  munzurvakfi.com
                </a>
              </div>
            </div>
          </div>

        </nav>

        {/* Masaüstü Sosyal Medya */}
        <div className="hidden md:flex gap-3 shrink-0">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook size={24} color="#b89b5e" /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter size={24} color="#b89b5e" /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={24} color="#b89b5e" /></a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube size={24} color="#b89b5e" /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn size={24} color="#b89b5e" /></a>
        </div>

        {/* Mobil Menü Butonu */}
        <div className="flex items-center md:hidden">
          <button className="text-stone-700 focus:outline-none cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : (
              <div className="space-y-1">
                <div className="bg-gray-800 w-6 h-1 rounded-full"></div>
                <div className="bg-gray-800 w-6 h-1 rounded-full"></div>
                <div className="bg-gray-800 w-6 h-1 rounded-full"></div>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* MOBİL MENÜ */}
      {isMenuOpen && (
        <nav className="md:hidden bg-[#fafaf9] border-t border-stone-200 px-4 pt-2 pb-6 flex flex-col space-y-3 shadow-lg max-h-[calc(100vh-80px)] overflow-y-auto">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald-800 text-stone-700 transition-colors font-semibold text-sm py-1">ANASAYFA</Link>
          
          {/* Mobil Hakkımızda */}
          <div className="flex flex-col">
            <button onClick={() => toggleMobileSub('hakkimizda')} className="flex items-center justify-between hover:text-emerald-800 text-stone-700 transition-colors font-semibold text-sm py-1 w-full text-left focus:outline-none">
              <span>HAKKIMIZDA</span>
            </button>
            {activeMobileSub === 'hakkimizda' && (
              <div className="flex flex-col pl-4 mt-1 space-y-2 border-l border-stone-200">
                <Link to="/amaclar" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">AMAÇLARIMIZ</Link>
                <Link to="/vakif-kuruculari" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">VAKIF KURUCULARI</Link>
                <Link to="/vakif-senedi" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">VAKIF SENEDİ</Link>
                <Link to="/kvkk" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">KVKK</Link>
              </div>
            )}
          </div>

          {/* Mobil Çalışmalarımız */}
          <div className="flex flex-col">
            <button onClick={() => toggleMobileSub('calismalarimiz')} className="flex items-center justify-between hover:text-emerald-800 text-stone-700 transition-colors font-semibold text-sm py-1 w-full text-left focus:outline-none">
              <span>ÇALIŞMALARIMIZ</span>
            </button>
            {activeMobileSub === 'calismalarimiz' && (
              <div className="flex flex-col pl-4 mt-1 space-y-2 border-l border-stone-200">
                <Link to="/egitimler" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">EĞİTİMLER</Link>
                <Link to="/burslar" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">BURSLAR</Link>
                <Link to="/projeler" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">PROJELER</Link>
                <Link to="/munzur-akademi" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">MUNZUR AKADEMİ</Link>
              </div>
            )}
          </div>

          {/* Mobil Yayınlarımız */}
          <div className="flex flex-col">
            <button onClick={() => toggleMobileSub('yayinlarimiz')} className="flex items-center justify-between hover:text-emerald-800 text-stone-700 transition-colors font-semibold text-sm py-1 w-full text-left focus:outline-none">
              <span>YAYINLARIMIZ</span>
            </button>
            {activeMobileSub === 'yayinlarimiz' && (
              <div className="flex flex-col pl-4 mt-1 space-y-2 border-l border-stone-200">
                <Link to="/raporlar" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">RAPORLAR</Link>
                <Link to="/yayinlar" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">YAYINLAR</Link>
                <Link to="/duyurular" onClick={() => setIsMenuOpen(false)} className="text-stone-600 text-sm py-1 font-medium">DUYURULAR</Link>
              </div>
            )}
          </div>

          {/* Mobil İletişim */}
          <div className="flex flex-col">
            <button onClick={() => toggleMobileSub('iletisim')} className="flex items-center justify-between hover:text-emerald-800 text-stone-700 transition-colors font-semibold text-sm py-1 w-full text-left focus:outline-none">
              <span>İLETİŞİM</span>
            </button>
            {activeMobileSub === 'iletisim' && (
              <div className="flex flex-col pl-4 mt-2 space-y-3 border-l border-stone-200 text-stone-600">
                <div>
                  <span className="block text-[10px] font-bold text-[#b89b5e]">ADRES:</span>
                  <p className="text-xs font-medium mt-0.5">Güneykonak Köyü Küme Evleri No: 9/A Ovacık / Tunceli</p>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-[#b89b5e]">E-POSTA:</span>
                  <a href="mailto:info@munzurvakfi.com" className="text-xs font-medium text-stone-600">munzurvakfi.com</a>
                </div>
              </div>
            )}
          </div>
          
          {/* Mobil Sosyal Medya İkonları */}
          <div className="flex gap-4 pt-4 border-t border-stone-200">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook size={20} color="#b89b5e" /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter size={20} color="#b89b5e" /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={20} color="#b89b5e" /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube size={20} color="#b89b5e" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn size={20} color="#b89b5e" /></a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header