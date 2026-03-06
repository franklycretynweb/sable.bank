export default function Compare() {
  return (
    <section className="bg-[#0a0a0a] py-10 lg:py-20 relative overflow-hidden">
      
      {/* Background Separator Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />

      {/* Marquee Header */}
      <div className="flex overflow-hidden py-12 lg:py-20 whitespace-nowrap mb-10">
         <div className="flex animate-marquee shrink-0 items-center">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center shrink-0">
                 <span className="text-white font-medium text-[40px] md:text-[48px] lg:text-[72px] tracking-tight mx-6 lg:mx-8">Porównaj Sable</span>
                 <span className="text-[#00E5C5] text-[16px] lg:text-[24px] mx-6 lg:mx-8 mt-1 lg:mt-2">•</span>
              </div>
            ))}
         </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
         {/* Cards Images Header */}
         <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:gap-16 mb-12 sm:mb-16">
            {/* Left Card */}
            <div className="flex flex-col items-center">
               <div className="w-full max-w-[180px] sm:max-w-[260px] lg:max-w-[340px] aspect-[1.58/1] rounded-[16px] lg:rounded-[24px] shadow-[0_10px_20px_rgba(0,0,0,0.5)] lg:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transform rotate-[10deg] relative mb-6 lg:mb-12 overflow-hidden bg-[#0d0d12] border border-white/5"
               >
                 <div className="absolute inset-0 opacity-80" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73h-2.184c-.328-1.396-.79-2.82-1.408-4.22C40.667 11.238 37.644 9.1 33.71 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22h-2.184zm-21.184 0c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73H8.862c-.328-1.396-.79-2.82-1.408-4.22C5.478 11.238 2.455 9.1-1.479 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22H-24V20h24zm71.184 0c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73h-2.184c-.328-1.396-.79-2.82-1.408-4.22C90.667 11.238 87.644 9.1 83.71 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22h-2.184z' fill='%2300E5C5' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                    backgroundSize: "60px 12px"
                  }} />
                 <div className="absolute top-3 left-3 lg:top-6 lg:left-6">
                    <span className="text-white font-bold text-sm lg:text-2xl tracking-tight">sable.</span>
                 </div>
                 <div className="absolute top-3 right-3 lg:top-6 lg:right-6 flex -space-x-1 lg:-space-x-2">
                    <div className="w-5 h-5 lg:w-10 lg:h-10 rounded-full bg-[#ff3b30] mix-blend-screen opacity-90" />
                    <div className="w-5 h-5 lg:w-10 lg:h-10 rounded-full bg-[#ffcc00] mix-blend-screen opacity-90" />
                 </div>
               </div>
               <h3 className="text-[#00E5C5] text-[13px] sm:text-[16px] lg:text-[20px] font-medium text-center leading-snug">Sable Zabezpieczona<br/>Karta Kredytowa & Debetowa</h3>
            </div>

            {/* Right Card */}
            <div className="flex flex-col items-center">
               <div className="w-full max-w-[180px] sm:max-w-[260px] lg:max-w-[340px] aspect-[1.58/1] rounded-[16px] lg:rounded-[24px] shadow-[0_10px_20px_rgba(0,229,197,0.15)] lg:shadow-[0_20px_40px_rgba(0,229,197,0.15)] transform rotate-[5deg] relative mb-6 lg:mb-12 overflow-hidden"
                    style={{
                      background: "linear-gradient(135deg, #00E5C5 0%, #009688 100%)",
                    }}
               >
                 <div className="absolute top-3 left-3 lg:top-6 lg:left-6">
                    <span className="text-black font-bold text-sm lg:text-2xl tracking-tight">sable.</span>
                 </div>
                 <div className="absolute top-3 right-3 lg:top-6 lg:right-6 flex -space-x-1 lg:-space-x-2">
                    <div className="w-5 h-5 lg:w-10 lg:h-10 rounded-full bg-[#111111] mix-blend-multiply opacity-90" />
                    <div className="w-5 h-5 lg:w-10 lg:h-10 rounded-full bg-[#333333] mix-blend-multiply opacity-90" />
                 </div>
               </div>
               <h3 className="text-[#00E5C5] text-[13px] sm:text-[16px] lg:text-[20px] font-medium text-center leading-snug">Sable Karta<br/>Debetowa</h3>
            </div>
         </div>

         {/* Comparison Table */}
         <div className="w-full border-t border-white/10 pt-4 flex flex-col">
            {[
              { label: "Bez miesięcznych opłat ani minimalnego salda", secured: true, debit: true },
              { label: "Depozyty ubezpieczone przez FDIC do 250 000 $", secured: true, debit: true },
              { label: "Nagrody, cash back i benefity karty", secured: true, debit: true },
              { label: "Wysyłaj czeki i przelewaj pieniądze bezpłatnie", secured: true, debit: true },
              { label: "Buduj historię kredytową od pierwszego dnia", secured: true, debit: false, lock: true },
              { label: "Rejestracja bez weryfikacji zdolności kredytowej", secured: true, debit: false, lock: true },
            ].map((row, i) => (
               <div key={i} className="grid grid-cols-[1fr_auto_auto] gap-2 sm:gap-4 py-4 sm:py-5 border-b border-white/5 items-center">
                  <span className="text-white text-[12px] sm:text-[14px] lg:text-[15px] font-light pr-2 sm:pr-4">{row.label}</span>
                  
                  {/* Secured Column */}
                  <div className="w-[80px] sm:w-[120px] lg:w-[240px] flex justify-center">
                     {row.secured && (
                       <svg width="20" height="20" className="sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                         <polyline points="20 6 9 17 4 12"></polyline>
                       </svg>
                     )}
                  </div>

                  {/* Debit Column */}
                  <div className="w-[80px] sm:w-[120px] lg:w-[240px] flex justify-center">
                     {row.debit ? (
                       <svg width="20" height="20" className="sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                         <polyline points="20 6 9 17 4 12"></polyline>
                       </svg>
                     ) : row.lock ? (
                       <svg width="16" height="16" className="sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                         <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                         <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                       </svg>
                     ) : null}
                  </div>
               </div>
            ))}
            
            {/* Price Row */}
            <div className="grid grid-cols-[1fr_auto_auto] gap-2 sm:gap-4 py-6 sm:py-8 items-center border-b border-white/5">
                <span className="text-white text-[12px] sm:text-[14px] lg:text-[15px] font-light pr-2 sm:pr-4">Koszt rocznie</span>
                <div className="w-[80px] sm:w-[120px] lg:w-[240px] flex justify-center items-end">
                   <span className="text-white text-[28px] sm:text-[36px] lg:text-[48px] font-bold leading-none">$0</span>
                   <span className="text-white/50 text-[10px] sm:text-[12px] ml-1 mb-0.5 sm:mb-1 font-light">/ mo</span>
                </div>
                <div className="w-[80px] sm:w-[120px] lg:w-[240px] flex justify-center items-end">
                   <span className="text-white text-[28px] sm:text-[36px] lg:text-[48px] font-bold leading-none">$0</span>
                   <span className="text-white/50 text-[10px] sm:text-[12px] ml-1 mb-0.5 sm:mb-1 font-light">/ mo</span>
                </div>
            </div>

            {/* CTA Row - Adjusted for Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-4 sm:gap-4 py-8 lg:py-10 items-center justify-items-center sm:justify-items-stretch">
                <span className="hidden sm:block pr-4"></span>
                <div className="w-full sm:w-[120px] lg:w-[240px] flex justify-center">
                   <a href="#" className="bg-[#00E5C5] text-black font-bold text-[10px] sm:text-[11px] lg:text-[13px] tracking-wider sm:tracking-widest uppercase px-4 sm:px-6 lg:px-8 py-3 lg:py-3.5 rounded-full hover:brightness-110 transition-all text-center whitespace-normal min-w-[140px] max-w-full leading-snug">
                     ZDOBĄDŹ KREDYT<br className="sm:hidden" /> & KONTO
                   </a>
                </div>
                <div className="w-full sm:w-[120px] lg:w-[240px] flex justify-center">
                   <a href="#" className="bg-[#00E5C5] text-black font-bold text-[10px] sm:text-[11px] lg:text-[13px] tracking-wider sm:tracking-widest uppercase px-4 sm:px-6 lg:px-8 py-3 lg:py-3.5 rounded-full hover:brightness-110 transition-all text-center min-w-[140px]">
                     ZDOBĄDŹ KONTO
                   </a>
                </div>
            </div>

         </div>
      </div>
    </section>
  );
}
