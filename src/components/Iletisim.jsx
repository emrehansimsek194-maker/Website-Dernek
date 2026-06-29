import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const Iletisim = () => {
  return (
    <section className="py-16 md:py-20 bg-gray-800 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ÜST BAŞLIK ALANI */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#b89b5e] uppercase block mb-2">
            BİZE ULAŞIN
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-black text-[#fafaf9] uppercase tracking-wide">
            İLETİŞİM BİLGİLERİ
          </h2>
          <div className="h-0.5 w-12 bg-emerald-700 mt-4"></div>
        </div>

        {/* RESPONSIVE GRID ALANI */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          {/* 1. ADRES BİLGİSİ */}
          <div className="flex space-x-4 items-start group">
            <div className="w-10 h-10 rounded-lg bg-stone-800 text-emerald-400 flex items-center justify-center shrink-0 border border-stone-700 group-hover:border-emerald-500/30 transition-colors">
              <MapPin className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#fafaf9] text-base mb-2 uppercase tracking-wide">Vakıf Merkezi</h3>
              <p className="text-sm text-stone-400 leading-relaxed font-sans">
               Güneykonak Köyü Küme Evleri No: 9/A Ovacık / Tunceli
              </p>
            </div>
          </div>

          {/* 2. TELEFON BİLGİSİ */}
          <div className="flex space-x-4 items-start group">
            <div className="w-10 h-10 rounded-lg bg-stone-800 text-emerald-400 flex items-center justify-center shrink-0 border border-stone-700 group-hover:border-emerald-500/30 transition-colors">
              <Phone className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#fafaf9] text-base mb-2 uppercase tracking-wide">Telefon</h3>
              <p className="text-sm text-stone-400 leading-relaxed font-sans">
              </p>
            </div>
          </div>

          {/* 3. E-POSTA BİLGİSİ */}
          <div className="flex space-x-4 items-start group">
            <div className="w-10 h-10 rounded-lg bg-stone-800 text-emerald-400 flex items-center justify-center shrink-0 border border-stone-700 group-hover:border-emerald-500/30 transition-colors">
              <Mail className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#fafaf9] text-base mb-2 uppercase tracking-wide">E-Posta</h3>
              <p className="text-sm text-stone-400 leading-relaxed font-sans">

                <a href="#" className="hover:text-emerald-400 transition-colors block break-all">munzurvakfı.com</a>
              </p>
            </div>
          </div>

          {/* 4. ÇALIŞMA SAATLERİ */}
          <div className="flex space-x-4 items-start group">
            <div className="w-10 h-10 rounded-lg bg-stone-800 text-emerald-400 flex items-center justify-center shrink-0 border border-stone-700 group-hover:border-emerald-500/30 transition-colors">
              <Clock className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#fafaf9] text-base mb-2 uppercase tracking-wide">Çalışma Saatleri</h3>
              <p className="text-sm text-stone-400 leading-relaxed font-sans">
                Pazartesi - Cumartesi<br />
                09:00 - 18:00
              </p>
            </div>
          </div>

        </div>

        {/* ALT TELİF HAKKI VE BİLGİ ALANI */}
        <div className="mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 font-sans gap-4">
          <p>© 2026 Munzur Kültürel ve Doğal Mirası Koruma Vakfı. Tüm Hakları Saklıdır.</p>
          <div className="flex space-x-6">
            <a href="#gizlilik" className="hover:text-stone-400 transition-colors">Gizlilik Politikası</a>
            <a href="#kullanim" className="hover:text-stone-400 transition-colors">Kullanım Şartları</a>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Iletisim