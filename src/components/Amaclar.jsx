import React from 'react'
import munzurAmaclarImg from '../images/munzur3.jpg'

const Amaclar = () => {
  return (
    <div className="pt-20 min-h-screen bg-[#fafaf9] text-stone-800 pb-16">
      
      {/* 1. ÜST SU PINARLARI BANDI (BANNER) */}
      <div className="w-full h-56 sm:h-72 md:h-80 bg-stone-900 overflow-hidden relative">
        <img 
          src={munzurAmaclarImg} 
          alt="Munzur Pınarları" 
          className="w-full h-full object-cover object-center opacity-90 contrast-105 brightness-95"
        />
        <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
      </div>

      {/* 2. ORTALANMIŞ KURUMSAM İÇERİK ALANI */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 mt-10 md:mt-14">
        
        {/* SAYFA BAŞLIĞI */}
        <div className="mb-10 md:mb-14 border-b border-stone-200 pb-6">
          <span className="text-xs font-mono font-bold tracking-widest text-[#b89b5e] uppercase block mb-2">
            MUNZUR VAKFI
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-black tracking-wide text-stone-950 uppercase">
            AMAÇLARIMIZ VE VİZYONUMUZ
          </h1>
        </div>

        {/* METNİN TAMAMI - MANİFESTO VE MİSYON DÜZENİ */}
        <div className="font-serif space-y-8 text-stone-900 text-base md:text-lg leading-relaxed font-normal">
          
          {/* Giriş Vurgusu / Evrensel Miras */}
          <div className="border-l-4 border-emerald-800 pl-6 my-6">
            <p className="text-lg md:text-xl font-medium text-stone-950 italic">
              "Munzur havzası; biyolojik çeşitliliği, inanç merkezleri, sözlü tarih ve kültürel belleği ile evrensel nitelikte bir miras alanıdır."
            </p>
          </div>

          {/* Kuruluş Amacı Paragrafı */}
          <p>
            Munzur Kültürel ve Doğal Mirası Koruma Vakfı Munzur havzasının
            kültürel, tarihsel ve doğal mirasının korunması, bu mirasın kuşaklar arası
            aktarımı ve toplumda farkındalık oluşturulması yönünde çalışmaları amaçlaması
            nedeniyle kurulmuştur.
          </p>

          {/* Faaliyet Alanları ve Farkındalık Paragrafı */}
          <p>
            Başta Munzur coğrafyasına özgü doğal mirasın korunması, bölgenin kültürel, 
            tarihsel ve toplumsal değerlerinin yaşatılması, ekolojik denge ve kültürel 
            hafızaya ilişkin farkındalık çalışmaları yapmak hedeflenmiştir.
          </p>

          {/* Ulusal ve Küresel Politikalar / Eğitsel Amaçlar Paneli */}
          <div className="pt-8 border-t border-stone-200/60 space-y-6">
            <p>
              Dünyada ve ülkemizde kültürel ve doğal alanların korunması ve gelecek nesillere
              aktarılması amacıyla bu alanların ekolojik özelliklerinin korunması ile
              biyolojik çeşitlilik kaybının önüne geçilmesi için milli politikaların
              oluşturulmasına yardımcı olmak amaçlanmıştır.
            </p>

            <p>
              İklim değişikliği, ekoloji ve çevre sorunları konusunda kamuoyunun eğitimi ve 
              bilgilendirilmesi, diğer canlıların ve ekosistemlerin yaşam hakkını gözeten ekolojik 
              bir bakış açısının bir vatandaşlık bilinci olarak gelişmesini sağlamak amaçlanmıştır.
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Amaclar