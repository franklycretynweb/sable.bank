export default function DarkCardSection() {
  return (
    <section className="bg-[#0a0a0a] min-h-[50vh] lg:min-h-[90vh] relative overflow-hidden flex items-center justify-center py-20">
      {/* Massive dark card */}
      <div 
        className="absolute right-[-10%] bottom-[-20%] w-[1000px] h-[600px] lg:w-[1500px] lg:h-[900px] rounded-[40px] shadow-2xl overflow-hidden"
        style={{
          background: "#0d0d12",
          transform: "rotate(-15deg)",
          zIndex: 10
        }}
      >
        {/* Wave pattern */}
        <div className="absolute inset-0 opacity-100" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73h-2.184c-.328-1.396-.79-2.82-1.408-4.22C40.667 11.238 37.644 9.1 33.71 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22h-2.184zm-21.184 0c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73H8.862c-.328-1.396-.79-2.82-1.408-4.22C5.478 11.238 2.455 9.1-1.479 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22H-24V20h24zm71.184 0c.345-1.57.85-3.153 1.54-4.73 2.502-5.72 6.57-8.525 10.985-8.525 4.415 0 8.483 2.805 10.985 8.525.69 1.577 1.195 3.16 1.54 4.73h-2.184c-.328-1.396-.79-2.82-1.408-4.22C90.667 11.238 87.644 9.1 83.71 9.1c-3.934 0-6.957 2.138-8.933 6.68-.618 1.4-1.08 2.824-1.408 4.22h-2.184z' fill='%2300E5C5' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 12px",
          transform: "scale(2.5) rotate(5deg)"
        }} />

        {/* EMV chip */}
        <div className="absolute top-[20%] right-[15%] w-20 h-16 lg:w-32 lg:h-24 rounded-lg flex items-center justify-center overflow-hidden border border-gray-600/50" style={{ background: "linear-gradient(to bottom right, #ddd, #999)" }}>
           <div className="grid grid-cols-2 gap-0.5 w-full h-full p-1">
              <div className="border border-gray-500/30 rounded-sm" />
              <div className="border border-gray-500/30 rounded-sm" />
              <div className="border border-gray-500/30 rounded-sm" />
              <div className="border border-gray-500/30 rounded-sm" />
           </div>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-[15%] left-[10%] lg:bottom-[20%] lg:left-[10%]">
          <span className="text-white font-bold text-6xl lg:text-8xl tracking-tight">sable.</span>
        </div>

        <div className="absolute bottom-[15%] right-[15%] lg:bottom-[20%] lg:right-[15%] flex">
          <div className="w-16 h-10 lg:w-24 lg:h-14 bg-[#ff3b30] rounded-full inline-block mr-[-24px] opacity-90 mix-blend-multiply" />
          <div className="w-16 h-10 lg:w-24 lg:h-14 bg-[#ffcc00] rounded-full inline-block opacity-90 mix-blend-multiply" />
        </div>
      </div>
    </section>
  );
}
