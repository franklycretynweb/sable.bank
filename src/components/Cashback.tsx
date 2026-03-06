import { type ReactNode } from "react";

/* Recognizable SVG brand logo approximations */
const WholeFoodsLogo = () => (
  <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-[#006e53] flex items-center justify-center flex-col leading-none text-white">
      <span className="text-[10px] md:text-[14px] font-bold tracking-tighter">WHOLE</span>
      <span className="text-[12px] md:text-[18px] font-extrabold tracking-tight">FOODS</span>
      <span className="text-[8px] md:text-[11px] font-semibold tracking-widest mt-0.5">MARKET</span>
  </div>
);

const NetflixLogo = () => (
  <svg className="w-10 h-10 md:w-16 md:h-16" viewBox="0 0 24 24" fill="none">
    <path d="M5 2L5 22L9 22L12 11L12 22L16.5 22C19 22 19 22 19 22V2L15 2L12 13L12 2H5Z" fill="#E50914"/>
  </svg>
);

const SpotifyLogo = () => (
  <svg className="w-12 h-12 md:w-[70px] md:h-[70px]" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="11" fill="#1DB954"/>
    <path d="M7 10.5C10 9.5 14 9.5 17 10.5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M8 13.5C10.5 12.5 13.5 12.5 16 13.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M9 16.3C11 15.5 13 15.5 15 16.3" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

const UberEatsLogo = () => (
   <div className="flex flex-col font-bold leading-none text-center">
      <span className="text-[18px] md:text-[24px] text-white">Uber</span>
      <span className="text-[24px] md:text-[32px] text-[#06C167]">Eats</span>
   </div>
);

const AmazonLogo = () => (
  <svg className="w-14 h-14 md:w-20 md:h-20" viewBox="0 0 24 24" fill="none">
    <path d="M4 15C4 15 8 18 13 18C18 18 21 16 21 16" stroke="#FF9900" strokeWidth="2" strokeLinecap="round"/>
    <path d="M19 14L21 16L19.5 17" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="4" y="13" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="Arial">a</text>
  </svg>
);

const UberLogo = () => (
   <span className="text-[24px] md:text-[36px] font-bold text-white">Uber</span>
);

const brands: { name: string; logo: ReactNode }[] = [
  { name: "Whole Foods", logo: <WholeFoodsLogo /> },
  { name: "Netflix", logo: <NetflixLogo /> },
  { name: "Spotify", logo: <SpotifyLogo /> },
  { name: "Uber Eats", logo: <UberEatsLogo /> },
  { name: "Amazon", logo: <AmazonLogo /> },
  { name: "Uber", logo: <UberLogo /> },
];

export default function Cashback() {
  return (
    <section className="flex flex-col lg:flex-row min-h-[600px] bg-[#0a0a0a]">
      
      {/* Left side: Dark background with text */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 py-16 lg:p-24 relative overflow-hidden bg-[#111116] rounded-br-[60px] lg:rounded-br-none lg:rounded-r-[60px]">
        
        <div className="w-full max-w-[440px] flex flex-col gap-12 relative z-10">
          
          {/* Block 1 */}
          <div>
             <h2 className="text-white text-[32px] lg:text-[36px] font-light leading-[1.2] mb-6 tracking-[-0.01em]">
                Zdobywaj <span className="font-bold">2% cash back</span> u<br/> ulubionych marek
             </h2>
             <p className="text-gray-400 text-[14px] leading-relaxed font-light">
                Zdobywaj 2% cash back u ulubionych marek, 1% cash back od wszystkich zakupów i podwójny cash back w pierwszym roku! Korzystaj z premium benefitów i wielu innych korzyści.
             </p>
          </div>

          {/* Block 2 */}
          <div>
             <h3 className="text-white text-[20px] lg:text-[22px] font-medium mb-3">
                Przeprowadzasz się do USA? Nie potrzebujesz SSN
             </h3>
             <p className="text-gray-400 text-[14px] leading-relaxed font-light">
                Zacznij budować historię kredytową jeszcze przed przyjazdem. Zarejestruj się, podając zagraniczny adres, paszport i dane wizy.
             </p>
          </div>

          {/* Block 3 */}
          <div>
             <h3 className="text-white text-[20px] lg:text-[22px] font-medium mb-3">
                Uzyskaj pomoc od prawdziwego człowieka
             </h3>
             <p className="text-gray-400 text-[14px] leading-relaxed font-light">
                Gdy masz pytania dotyczące swoich finansów, uzyskaj wielojęzyczne wsparcie kiedy tylko potrzebujesz — przez czat w aplikacji, e-mail, telefon i nasze FAQ.
             </p>
          </div>

        </div>
      </div>

      {/* Right side: Darker background with logos */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 py-16 lg:p-24 overflow-hidden">
         <div className="w-full max-w-[440px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4 lg:gap-8">
            {brands.map(({ name, logo }) => (
               <div 
                 key={name}
                 className="bg-[#151518] border border-white/5 aspect-square rounded-[24px] lg:rounded-[36px] flex items-center justify-center shadow-lg transition-transform hover:scale-105"
               >
                  {logo}
               </div>
            ))}
         </div>
      </div>

    </section>
  );
}
