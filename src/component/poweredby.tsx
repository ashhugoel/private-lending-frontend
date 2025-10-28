export default function Poweredby() {
    return (
      <a 
      href="https://www.arcium.com/"
        className="
          fixed flex items-center gap-2
          left-1/2 -translate-x-1/2 bottom-6
          border border-[#6d45ff] bg-[#0a0a0f]/70 backdrop-blur-md
          rounded-full px-4 py-2 shadow-[0_0_20px_-4px_rgba(109,69,255,0.5)]
          text-white font-medium
          animate-fade-in
          hover:shadow-[0_0_25px_-2px_rgba(109,69,255,0.8)]
          transition-shadow duration-300
          cursor-pointer
          "
      >
        <span className="font-semibold tracking-wide animate-glow">
          Powered By <span className="font-bold text-[#a78bfa] text-[15px]">Arcium</span>
        </span>
        <img
          src="https://img.cryptorank.io/coins/arcium_elusiv1742325630743.png"
          className="h-7 w-7 animate-float"
          alt="Arcium"
        />
      </a>
    );
  }
  