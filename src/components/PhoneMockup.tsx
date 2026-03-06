export default function PhoneMockup() {
  return (
    <div className="relative select-none" style={{ isolation: "isolate" }}>
      {/* Phone body */}
      <div
        className="relative rounded-[46px] p-[12px] shadow-2xl"
        style={{
          background: "linear-gradient(145deg, #1e1e2e 0%, #131320 100%)",
          border: "1px solid rgba(255,255,255,0.1)",
          width: 320,
        }}
      >
        {/* Dynamic island */}
        <div
          className="absolute top-[16px] left-1/2 -translate-x-1/2 bg-black rounded-full z-20"
          style={{ width: 100, height: 30 }}
        />

        {/* Screen */}
        <div
          className="rounded-[36px] overflow-hidden relative"
          style={{
            background: "#0a0a0a",
            height: 650,
          }}
        >
          {/* Status bar */}
          <div className="flex items-center justify-between px-7 pt-[60px] pb-4">
            <span className="text-[12px] text-white font-semibold">9:41</span>
            <div className="flex items-center gap-2">
              <svg width="18" height="12" viewBox="0 0 16 11" fill="none">
                <rect x="0" y="7" width="2.5" height="4" rx="0.5" fill="white"/>
                <rect x="3.5" y="5" width="2.5" height="6" rx="0.5" fill="white"/>
                <rect x="7" y="2.5" width="2.5" height="8.5" rx="0.5" fill="white"/>
                <rect x="10.5" y="0" width="2.5" height="11" rx="0.5" fill="white"/>
              </svg>
              <div className="relative w-6 h-3 rounded-sm border border-white flex items-center px-0.5">
                <div className="h-1.5 bg-white rounded-sm flex-1" />
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="flex items-center justify-center px-6 pb-6 relative">
            <div className="absolute left-6 text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            </div>
            <h1 className="text-white font-bold text-xl tracking-tight">sable.</h1>
          </div>

          {/* Accounts Tab */}
          <div className="px-6 mb-4">
            <p className="text-white text-[11px] font-bold tracking-[0.1em]">ACCOUNTS</p>
          </div>

          {/* Cards Carousel Container */}
          <div className="flex px-6 gap-4 overflow-hidden relative">
            {/* Main Card (Credit) */}
            <div className="w-[230px] shrink-0 rounded-2xl bg-[#111118] p-5 flex flex-col justify-between border border-white/5 relative overflow-hidden" style={{ minHeight: "220px" }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
              
              <div>
                <p className="text-white/60 text-[10px] font-bold tracking-wider mb-2">CREDIT CARD</p>
                <p className="text-white font-bold text-[32px] leading-none mb-2 tracking-tight">$1860.00</p>
                <p className="text-[#00E5C5] text-[11px] font-medium">$5,000.00 available</p>
              </div>

              <div className="bg-white/10 rounded-lg px-3 py-2.5 mt-6 backdrop-blur-md flex items-center justify-between border border-white/10">
                <span className="text-white text-[11px] font-medium">Payment due in 7 days</span>
              </div>
            </div>

            {/* Second Card (Bank Account) peeking */}
            <div className="w-[230px] shrink-0 rounded-2xl bg-[#111118] p-5 flex flex-col justify-start border border-white/5 relative overflow-hidden" style={{ minHeight: "220px", opacity: 0.8 }}>
              <p className="text-white/60 text-[10px] font-bold tracking-wider mb-2">BANK ACCOUNT</p>
              <p className="text-white font-bold text-[28px] leading-none mb-6 tracking-tight">$9,510</p>
              
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E50914] flex items-center justify-center text-white text-[10px] font-bold">N</div>
                  <div className="flex-1">
                    <p className="text-white text-[11px] font-medium">Netflix</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#1DB954] flex items-center justify-center text-white text-[10px] font-bold">S</div>
                  <div className="flex-1">
                    <p className="text-white text-[11px] font-medium">Spotify</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center px-10 mt-8 mb-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </div>
              <p className="text-white text-[10px] font-medium">Add money</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </div>
              <p className="text-white text-[10px] font-medium">Send money</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
              <p className="text-white text-[10px] font-medium">Pay bills</p>
            </div>
          </div>

          {/* For You Section */}
          <div className="px-6">
            <p className="text-white text-[11px] font-bold tracking-[0.1em] mb-4">FOR YOU</p>
            
            <div className="rounded-2xl h-32 relative overflow-hidden bg-gray-800">
              <div className="absolute inset-0 bg-black/40 z-10"></div>
              <img src="https://images.unsplash.com/photo-1529156069898-49953eb1b5ae?auto=format&fit=crop&q=80&w=400" alt="Refer" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 z-20 p-5 flex flex-col justify-end">
                <p className="text-white font-bold text-[16px] leading-tight">Refer a friend.</p>
                <p className="text-white font-bold text-[16px] leading-tight text-[#00E5C5]">Give $20, Get $20</p>
              </div>
              <div className="absolute top-4 right-4 z-20 w-6 h-6 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-md">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </div>
            </div>
          </div>

          {/* Bottom Nav Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-black/80 backdrop-blur-xl border-t border-white/10 flex justify-around items-center px-8 pb-4">
             <div className="flex flex-col items-center gap-1 opacity-100">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00E5C5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
             </div>
             <div className="flex flex-col items-center gap-1 opacity-40">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
             </div>
             <div className="flex flex-col items-center gap-1 opacity-40">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
             </div>
             <div className="flex flex-col items-center gap-1 opacity-40">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
