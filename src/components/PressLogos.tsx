export default function PressLogos() {
  return (
    <section className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-16 sm:gap-24 lg:gap-32">
          {/* yahoo! finance */}
          <div className="flex flex-col items-center justify-center leading-none">
            <span className="font-bold text-[32px] text-white tracking-tighter">yahoo!</span>
            <span className="font-semibold text-[13px] text-white tracking-widest uppercase mt-1">finance</span>
          </div>
          {/* Bloomberg */}
          <span className="font-bold text-[30px] text-white tracking-tight leading-none">
            Bloomberg
          </span>
          {/* Business Insider */}
          <div className="flex flex-col items-start justify-center leading-none">
            <span className="font-bold text-[18px] text-white tracking-widest uppercase">BUSINESS</span>
            <span className="font-bold text-[18px] text-white tracking-widest uppercase mt-0.5">INSIDER</span>
          </div>
          {/* Forbes */}
          <span className="font-bold italic text-[36px] text-white leading-none">
            Forbes
          </span>
        </div>
      </div>
    </section>
  );
}
