import React from 'react'
import munzurImg from '../images/munzur.avif'

const VakifSenedi = () => {
  return (
    <div className="pt-20 min-h-screen bg-stone-50 flex flex-col items-center pb-12">
      
      {/* 1. ÜST MANZARA BANDI */}
      <div className="w-full h-36 sm:h-48 md:h-64 bg-stone-200 overflow-hidden relative">
        <img 
          src={munzurImg} 
          alt="Munzur" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* 2. RESPONSIVE CONTAINER ALANI */}
      <div className="w-full max-w-5xl px-4 sm:px-6 mt-6 md:mt-8 flex flex-col">
        
        {/* RESMİN ALTINDAKİ BAŞLIK ALANI */}
        <div className="mb-4 md:mb-6  border-stone-200 pb-3 md:pb-4">
          <h1 className="text-xl md:text-3xl font-serif font-black tracking-wide text-center text-stone-900 uppercase">
            VAKIF SENEDİ
          </h1>
     
        </div>

        {/* RESPONSIVE PDF KAPSAYICISI (iframe için mobil uyumlu yükseklik ayarlı) */}
        <div className="w-full h-[55vh] md:h-[75vh] bg-white p-1 md:p-2 rounded-xl shadow-md border border-stone-200/80">
          <iframe
            src="documents/vakif-senedi.pdf"
            className="w-full h-full rounded-lg"
            title="Munzur Vakfı Kuruluş Senedi"
            allow="fullscreen"
          />
        </div>

      </div>

    </div>
  )
}

export default VakifSenedi