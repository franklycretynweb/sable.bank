export default function CardShowcase() {
  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden flex items-center justify-center">
      <div className="max-w-[1200px] w-full mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          
          {/* Left: Floating light card */}
          <div className="flex-1 flex justify-center relative w-full">
             <div 
                className="relative w-[320px] lg:w-[500px] h-[200px] lg:h-[315px] rounded-[24px] lg:rounded-[32px] shadow-[0_40px_80px_rgba(0,0,0,0.15)] transform -rotate-[12deg]"
                style={{
                  background: "linear-gradient(110deg, #ffffff 0%, #ffffff 30%, #e0fcf9 50%, #90e0d8 70%, #ffffff 100%)",
                  boxShadow: "0 30px 60px rgba(0,201,167,0.2), inset 0 0 0 1px rgba(255,255,255,1)"
                }}
             >
                {/* Holographic shine */}
                <div 
                  className="absolute inset-0 rounded-[24px] lg:rounded-[32px] opacity-50 mix-blend-overlay"
                  style={{
                    background: "radial-gradient(circle at 70% 30%, rgba(255,255,255,1) 0%, rgba(0,229,197,0.4) 30%, transparent 60%)"
                  }}
                />
                
                <div 
                  className="absolute inset-0 rounded-[24px] lg:rounded-[32px] opacity-30 mix-blend-color-burn"
                  style={{
                    background: "linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.1) 100%)"
                  }}
                />

                {/* Card content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                   <div className="flex justify-between items-start">
                     {/* EMV chip */}
                     <div className="w-12 h-16 border border-gray-300 rounded-lg flex flex-col justify-between py-1" style={{ background: "linear-gradient(to bottom right, #f8f8f8, #e0e0e0)" }}>
                        <div className="h-[1px] w-full bg-gray-300" />
                        <div className="h-[1px] w-full bg-gray-300" />
                        <div className="h-[1px] w-full bg-gray-300" />
                     </div>
                   </div>
                   
                   <div className="flex justify-between items-end">
                      <span className="text-black font-bold text-4xl tracking-tight">sable.</span>
                      <div className="flex">
                        <div className="w-14 h-9 bg-[#ff3b30] rounded-full inline-block mr-[-14px] opacity-90 mix-blend-multiply" />
                        <div className="w-14 h-9 bg-[#ffcc00] rounded-full inline-block opacity-90 mix-blend-multiply" />
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Right: Text only */}
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="text-[50px] lg:text-[72px] font-medium text-black leading-[1.05] tracking-[-0.03em]">
              Otwórz konto bankowe<br/>
              &amp;<br/>
              kartę debetową <span className="text-[#00E5C5] font-light">w pięć<br/>minut.</span>
            </h2>
            <p className="text-[15px] lg:text-[16px] text-gray-500 leading-[1.6] max-w-[420px] font-light">
              Otwórz konto w całości online. Bez papierów, bez wizyt w oddziale, bez czekania. Tylko elegancka karta, która działa wszędzie.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}
