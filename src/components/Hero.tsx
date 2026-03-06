export default function Hero() {
  return (
    <section
      className="relative bg-[#0a0a0a] min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-48 md:pt-0 md:pb-0"
    >
      {/* Top gradient scrim for navbar readability (desktop) */}
      <div className="hidden md:block absolute top-0 left-0 right-0 h-[120px] z-[11] pointer-events-none" style={{ background: "linear-gradient(to bottom, #0a0a0a 0%, #0a0a0a 30%, transparent 100%)" }} />

      {/* Light floating card (top left) - Responsive positioning */}
      <div 
        className="absolute top-[-20px] left-[-60px] md:top-[-15%] md:left-[50%] md:-translate-x-[120%] w-[280px] h-[180px] md:w-[600px] md:h-[380px] rounded-[16px] md:rounded-[24px] pointer-events-none transform -rotate-[15deg] md:-rotate-[25deg]"
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f0f4f8 100%)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.5)",
          zIndex: 10
        }}
      >
        <div className="absolute top-4 left-4 md:top-8 md:left-8">
          <span className="text-black font-bold text-xl md:text-3xl tracking-tight">sable.</span>
        </div>
        <div className="absolute top-4 right-4 md:top-8 md:right-8 w-8 h-6 md:w-14 md:h-10 rounded-md opacity-20 bg-gray-400" />
        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 flex">
          <div className="w-6 h-6 md:w-10 md:h-10 bg-[#ff3b30] rounded-full inline-block mr-[-6px] md:mr-[-10px] opacity-90 mix-blend-multiply" />
          <div className="w-6 h-6 md:w-10 md:h-10 bg-[#ffcc00] rounded-full inline-block opacity-90 mix-blend-multiply" />
        </div>
      </div>

      {/* Dark floating card (bottom right) - Turquoise wave pattern - Responsive positioning */}
      <div 
        className="absolute bottom-[20px] right-[-60px] md:bottom-[-20%] md:right-[50%] md:translate-x-[110%] w-[280px] h-[180px] md:w-[600px] md:h-[380px] rounded-[16px] md:rounded-[24px] pointer-events-none transform rotate-[15deg] md:rotate-[25deg] overflow-hidden"
        style={{
          background: "#0d0d12",
          boxShadow: "0 15px 40px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.1)",
          zIndex: 0
        }}
      >
        {/* Wave pattern */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73h-2.184c-.328-1.396-.79-2.82-1.408-4.22C40.667 11.238 37.644 9.1 33.71 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22h-2.184zm-21.184 0c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73H8.862c-.328-1.396-.79-2.82-1.408-4.22C5.478 11.238 2.455 9.1-1.479 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22H-24V20h24zm71.184 0c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73h-2.184c-.328-1.396-.79-2.82-1.408-4.22C90.667 11.238 87.644 9.1 83.71 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22h-2.184z' fill='%2300E5C5' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 12px"
        }} />
        <div className="absolute top-4 left-4 md:top-8 md:left-8 w-8 h-6 md:w-14 md:h-10 rounded-md opacity-20 border border-white" />
        <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 flex">
          <div className="w-6 h-6 md:w-10 md:h-10 bg-[#ff3b30] rounded-full inline-block mr-[-6px] md:mr-[-10px] opacity-90 mix-blend-screen" />
          <div className="w-6 h-6 md:w-10 md:h-10 bg-[#ffcc00] rounded-full inline-block opacity-90 mix-blend-screen" />
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 relative z-20 text-center flex flex-col items-center mt-10 md:mt-20">
        {/* Headline */}
        <h1
          className="font-medium leading-[1.05] tracking-[-0.03em] text-white mb-10"
          style={{ fontSize: "clamp(46px, 7vw, 96px)" }}
        >
          <span className="opacity-90 font-light">Najszybsza, najbardziej<br /> premium droga do</span><br />
          <span className="font-bold">wolności finansowej</span>
        </h1>

        {/* CTA */}
        <a
          href="#"
          className="inline-flex items-center justify-center font-bold text-[12px] tracking-[0.15em] uppercase px-8 py-3.5 rounded-full transition-all duration-200 hover:brightness-110 active:scale-95"
          style={{ background: "#00E5C5", color: "#000000" }}
        >
          ODKRYJ
        </a>
      </div>

      {/* FDIC Info - Bottom Layout */}
      <div className="absolute bottom-6 left-6 right-6 md:right-auto md:bottom-8 md:left-8 z-20 flex items-start gap-3 md:max-w-[300px]">
        <div className="font-bold text-white text-[16px] tracking-tight leading-none shrink-0 mt-[1px]">FDIC</div>
        <p className="text-gray-400 text-[10px] leading-[1.4]">
          Usługi bankowe świadczone przez Coastal Community Bank, członka FDIC. Na podstawie licencji Mastercard International Inc.
        </p>
      </div>
    </section>
  );
}
