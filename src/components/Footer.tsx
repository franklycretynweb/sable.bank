export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] pt-20 pb-10 px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24">
          <div className="flex flex-col md:flex-row gap-20">
            {/* Column 1 */}
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-white text-[22px] font-bold mb-2">Sable Kredyt</h3>
                <div className="flex flex-col gap-1">
                  <a href="#" className="text-gray-400 text-[13px] hover:text-white transition-colors">Sable ONE - Kredyt</a>
                  <a href="#" className="text-[#00E5C5] text-[13px] hover:text-[#00E5C5]/80 transition-colors">Ocena Kredytowa — Wkrótce</a>
                </div>
              </div>
              
              <div>
                <h3 className="text-white text-[22px] font-bold">Sable Konto</h3>
              </div>
              
              <div>
                <h3 className="text-white text-[22px] font-bold">Aplikacja</h3>
              </div>

              <div>
                <h3 className="text-white text-[22px] font-bold mb-2">Dowiedz się więcej</h3>
                <div className="flex flex-col gap-1">
                  <a href="#" className="text-gray-400 text-[13px] hover:text-white transition-colors">FAQ</a>
                  <a href="#" className="text-gray-400 text-[13px] hover:text-white transition-colors">O Sable</a>
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-white text-[22px] font-bold mb-2">Kontakt</h3>
                <div className="flex flex-col gap-1">
                  <a href="#" className="text-gray-400 text-[13px] hover:text-white transition-colors">E-mail: help@sablecard.com</a>
                  <a href="#" className="text-gray-400 text-[13px] hover:text-white transition-colors">Siedziba: New York, NY</a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3 - Huge Logo */}
          <div className="mt-12 md:mt-0">
            <h2 className="text-white font-bold tracking-tight" style={{ fontSize: "clamp(80px, 12vw, 160px)", lineHeight: 0.8 }}>
              sable.
            </h2>
          </div>
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-12 gap-6">
          <div className="flex items-center gap-6">
            <a href="#" className="text-white hover:text-[#00E5C5] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="text-white hover:text-[#00E5C5] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            <a href="#" className="text-white hover:text-[#00E5C5] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="text-white hover:text-[#00E5C5] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
            <a href="#" className="text-white hover:text-[#00E5C5] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
            </a>
          </div>
          <p className="text-gray-400 text-[12px]">
            © Sable Money, Inc. wszelkie prawa zastrzeżone
          </p>
        </div>

        {/* Fine Print */}
        <div className="border-t border-white/10 pt-8 pb-4">
          <div className="flex gap-4 mb-6">
            <a href="#" className="text-gray-400 hover:text-white text-[10px] transition-colors">Polityka Prywatności</a>
            <span className="text-gray-600 text-[10px]">|</span>
            <a href="#" className="text-gray-400 hover:text-white text-[10px] transition-colors">Regulamin</a>
          </div>
          <div className="flex flex-col gap-4 text-gray-500 text-[9px] leading-[1.6] max-w-4xl">
            <p>
              Usługi bankowe świadczone przez Coastal Community Bank, członka FDIC, na podstawie licencji Mastercard International Inc.
              Konto Sable jest kontem rozliczeniowym. Karta debetowa wydawana jest przez Coastal Community Bank, członka FDIC.
              Prosimy pamiętać, że Sable wymaga ukończenia 18 lat. Zarówno obywatele USA, jak i osoby spoza USA mogą wnioskować o otwarcie konta bankowego.
              ** W przypadku obu kart — kredytowej i debetowej — numer SSN nie jest wymagany.
            </p>
            <p>
              Prosimy zapoznać się z naszym regulaminem. Mogą obowiązywać wykluczenia.
              Produkt bankowy wydany przez Mastercard. Szczegółowe informacje na temat zakresu ochrony znajdują się w obowiązujących warunkach i ograniczeniach.
              Sable nie przeprowadza twardego zapytania kredytowego.
            </p>
            <p>
              † Sable jest zarejestrowanym znakiem towarowym Sable Money, Inc.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
