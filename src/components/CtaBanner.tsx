export default function CtaBanner() {
  return (
    <section className="bg-[#0a0a0a] py-10 px-6 lg:px-8">
      <div 
        className="max-w-[1200px] mx-auto rounded-3xl overflow-hidden relative min-h-[400px] flex items-end p-10 md:p-16"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1529156069898-49953eb1b5ae?auto=format&fit=crop&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-8 relative z-10">
          
          <div className="max-w-xl">
            <h2 className="text-white font-medium leading-[1.1] mb-4">
              <span className="text-[28px] md:text-[36px] block mb-1">Dołącz do ponad</span>
              <span className="text-[52px] md:text-[72px] font-bold">400 000</span>
              <span className="text-[28px] md:text-[36px] ml-3">kont</span>
            </h2>
            <p className="text-white/90 text-[16px] md:text-[18px] leading-[1.5] max-w-md">
              Pobierz Sable i korzystaj z bankowości bez granic — dla bardziej połączonego świata.
            </p>
          </div>

          <div className="flex flex-row gap-4 shrink-0">
            {/* Google Play Button */}
            <a href="#" className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 hover:bg-gray-100 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.52495 1.5815C3.38555 1.7454 3.30078 1.99645 3.30078 2.32174V21.6784C3.30078 22.0037 3.38555 22.2547 3.52495 22.4186L3.58285 22.4704L14.7171 11.3361V11.1165L3.58285 0.0439453L3.52495 1.5815Z" fill="#00E5C5"/>
                <path d="M19.4975 16.1264L14.7168 11.3361V11.1165L19.4886 6.34509L19.5555 6.38078L25.1763 9.57008C26.7821 10.48 26.7821 11.9727 25.1763 12.887L19.5555 16.0895L19.4975 16.1264Z" fill="#00E5C5"/>
                <path d="M19.5553 16.0895L14.7168 11.2246L3.5249 22.4185C4.0066 22.9225 4.79615 22.985 5.6704 22.4899L19.5553 16.0895Z" fill="#00E5C5"/>
                <path d="M19.5553 6.38078L5.6704 0.0439453C4.79615 -0.455648 4.0066 0.00645014 3.5249 0.510444L14.7168 11.2246L19.5553 6.38078Z" fill="#00E5C5"/>
              </svg>
              <div>
                <div className="text-[10px] text-gray-600 leading-none mb-0.5">GET IT ON</div>
                <div className="text-[14px] font-bold text-gray-900 leading-none">Google Play</div>
              </div>
            </a>

            {/* App Store Button */}
            <a href="#" className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 hover:bg-gray-100 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5135 15.6983C16.4862 12.352 19.2618 10.7428 19.3801 10.6681C17.8183 8.39763 15.3697 8.09459 14.5093 8.05387C12.4795 7.84852 10.5113 9.26629 9.47161 9.26629C8.42939 9.26629 6.81232 8.08639 5.12282 8.10777C3.1235 8.13689 1.25816 9.27181 0.230752 11.0664C-1.8596 14.7121 0.697415 20.0811 2.73177 23.0453C3.72591 24.4925 4.88188 26.1264 6.44856 26.0759C7.96265 26.0234 8.52737 25.1054 10.3396 25.1054C12.15 25.1054 12.6888 26.0759 14.2562 26.0487C15.8752 26.0234 16.8837 24.5702 17.8697 23.119C19.0069 21.464 19.4756 19.8633 19.5015 19.7818C19.4626 19.7643 16.5407 18.6483 16.5135 15.6983Z" fill="#09090D"/>
                <path d="M12.9868 5.7601C13.8242 4.74797 14.3855 3.35446 14.2327 1.95703C13.018 2.00555 11.5363 2.76635 10.671 3.77459C9.89467 4.67316 9.21989 6.09675 9.39857 7.47087C10.7482 7.57567 12.1481 6.77221 12.9868 5.7601Z" fill="#09090D"/>
              </svg>
              <div>
                <div className="text-[10px] text-gray-600 leading-none mb-0.5">Download on the</div>
                <div className="text-[14px] font-bold text-gray-900 leading-none">App Store</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
