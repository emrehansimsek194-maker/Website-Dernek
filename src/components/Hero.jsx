import React from 'react'
import munzurHeroImg from '../images/munzur2.jpg' // Görselin yoluna göre import edin

const Hero = () => {
  return (
    <section className="relative w-full h-[85vh] md:h-screen bg-stone-950 overflow-hidden flex items-center">
      
      {/* Arka Plan Görseli */}
      <img 
        src={munzurHeroImg}
        alt="Munzur Vadisi" 
        className="absolute inset-0 w-full h-full object-cover opacity-55 object-center"
      />

      {/* Gradyan Karartma Katmanı (Yazıların net okunması ve sinematik durması için) */}
      <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent md:from-black/75"></div>

      {/* İçerik Alanı */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl flex flex-col items-start space-y-6 md:space-y-8">
          
          {/* Üst Küçük Rozet (Badge) */}
          <div className="flex items-center space-x-2 bg-emerald-900/80 backdrop-blur-sm px-3 py-1.5 rounded-md border border-emerald-700/50 shadow-sm">
            {/* Küçük bir logo/simge alanı */}
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-emerald-300 uppercase">
              MUNZUR KÜLTÜREL VE DOĞAL MİRASI KORUMA VAKFI
            </span>
          </div>

          {/* Ana Başlık (Tipografi Ayarlı) */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#fafaf9] leading-[1.15] md:leading-[1.1] drop-shadow-sm font-medium">
            Munzur'un Özgür Suları ve <br className="hidden sm:inline" />
            <span className="italic text-emerald-400 font-normal">Kadim Kültürü</span> Geleceğe Akıyor
          </h1>

          {/* Alt Açıklama Metni */}
          <p className="text-stone-300 text-sm md:text-base max-w-2xl leading-relaxed font-sans font-normal tracking-wide">
            Tunceli/Munzur havzasının benzersiz doğal zenginliklerini, kutsal sayılan 
            pınarlarını ve biyolojik çeşitliliğini bilim, hukuk ve toplumsal bilinç temelinde 
            koruyoruz.
          </p>

          {/* Butonlar Alanı */}
          <div className="flex flex-wrap gap-4 pt-2">
            
            {/* Çalışmalarımızı İncele Butonu */}
            <button className="flex items-center space-x-2 bg-emerald-800 hover:bg-emerald-700 text-[#fafaf9] px-6 py-3.5 rounded-md font-semibold text-sm transition-all duration-200 shadow-md group cursor-pointer">
              <span>Çalışmalarımızı İncele</span>
              <svg 
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            {/* Bizi Tanıyın Butonu */}
            <button className="bg-stone-800/80 hover:bg-stone-700 text-[#fafaf9] border border-stone-700/60 backdrop-blur-sm px-6 py-3.5 rounded-md font-semibold text-sm transition-all duration-200 shadow-md cursor-pointer">
              Bizi Tanıyın
            </button>

          </div>

        </div>
      </div>

    </section>
  )
}

export default Hero