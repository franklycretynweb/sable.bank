"use client";

import PhoneMockup from "./PhoneMockup";

const featureItemsLeft = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00E5C5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
    title: "Zdobądź zabezpieczoną kartę kredytową i konto bankowe w 5 minut.",
    description: "Bez historii kredytowej, weryfikacji zdolności kredytowej ani minimalnego depozytu.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00E5C5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v6a8 8 0 0 1-16 0V4z"/><path d="M12 2v2"/><path d="M12 18v4"/><path d="M8 22h8"/>
      </svg>
    ),
    title: "Jedyna premium karta do budowania historii kredytowej.",
    description: "2% nieograniczony cash back u ulubionych marek, podwójny cash back w pierwszym roku, premium benefity i wiele więcej!",
  },
];

const featureItemsRight = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00E5C5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: "Buduj swoją historię kredytową w USA",
    description: "Wierzymy w budowanie dobrych nawyków finansowych. Zacznij budować kredyt w USA razem z Sable.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00E5C5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    title: "Bankuj jak globalny obywatel z Sable.",
    description: "Zacznij budować historię kredytową jeszcze przed przyjazdem do USA. Osoby spoza USA mogą aplikować przy użyciu paszportu i wizy.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#0a0a0a] py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-[#00E5C5] text-[11px] font-bold tracking-[0.18em] uppercase mb-4">
            400 000 KONT I WCIĄŻ ROŚNIEMY
          </p>
          <h2 className="text-white font-medium leading-[1.1] tracking-[-0.02em] max-w-[800px] mx-auto" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>
            <span className="font-bold">Bez ukrytych opłat. Bez weryfikacji kredytowej.</span><br />
            <span className="opacity-90 font-light">Koniec z barierami w budowaniu kredytu.</span>
          </h2>
        </div>

        <div className="relative flex justify-center items-center min-h-[700px]">
          {/* Central Phone */}
          <div className="relative z-10 transform rotate-[10deg] scale-[1.1] lg:scale-[1.2] shadow-2xl">
            <PhoneMockup />
          </div>

          {/* Floating features - Desktop Layout */}
          <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
            {/* Left Top */}
            <div className="absolute top-[10%] left-[5%] w-[280px] pointer-events-auto">
              <div className="mb-4">{featureItemsLeft[0].icon}</div>
              <h3 className="text-white text-[16px] font-bold mb-3 leading-snug">{featureItemsLeft[0].title}</h3>
              <p className="text-gray-400 text-[13px] leading-relaxed">{featureItemsLeft[0].description}</p>
            </div>
            
            {/* Left Bottom */}
            <div className="absolute bottom-[10%] left-[5%] w-[280px] pointer-events-auto">
              <div className="mb-4">{featureItemsLeft[1].icon}</div>
              <h3 className="text-white text-[16px] font-bold mb-3 leading-snug">{featureItemsLeft[1].title}</h3>
              <p className="text-gray-400 text-[13px] leading-relaxed">{featureItemsLeft[1].description}</p>
            </div>

            {/* Right Top */}
            <div className="absolute top-[10%] right-[5%] w-[280px] text-right flex flex-col items-end pointer-events-auto">
              <div className="mb-4">{featureItemsRight[0].icon}</div>
              <h3 className="text-white text-[16px] font-bold mb-3 leading-snug">{featureItemsRight[0].title}</h3>
              <p className="text-gray-400 text-[13px] leading-relaxed">{featureItemsRight[0].description}</p>
            </div>

            {/* Right Bottom */}
            <div className="absolute bottom-[10%] right-[5%] w-[280px] text-right flex flex-col items-end pointer-events-auto">
              <div className="mb-4">{featureItemsRight[1].icon}</div>
              <h3 className="text-white text-[16px] font-bold mb-3 leading-snug">{featureItemsRight[1].title}</h3>
              <p className="text-gray-400 text-[13px] leading-relaxed">{featureItemsRight[1].description}</p>
            </div>
          </div>
        </div>

        {/* Mobile Layout for features */}
        <div className="lg:hidden mt-24 grid gap-10 sm:grid-cols-2 relative z-20">
           {[...featureItemsLeft, ...featureItemsRight].map((item, i) => (
             <div key={i} className="bg-[#12121a]/80 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-white text-[15px] font-bold mb-2 leading-tight">{item.title}</h3>
                <p className="text-gray-400 text-[13px] leading-relaxed">{item.description}</p>
             </div>
           ))}
        </div>

      </div>
    </section>
  );
}
