export default function SearchPanel() {
  return (
    <section className="relative left-1/2 min-h-[500px] w-screen -translate-x-1/2 overflow-hidden bg-[#0e0e0e] text-white lg:min-h-[520px]">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/velv.jpeg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/velvet-hero.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#260000]/95 via-[#3b0000]/70 to-black/20" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[500px] w-full max-w-7xl items-center px-4 pb-40 pt-10 sm:px-6 lg:min-h-[520px] lg:px-8">
        <div className="max-w-[720px]">
          <div className="hero-item hero-delay-1 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/20 px-4 py-2 opacity-0 backdrop-blur-md">
            <span className="text-[#c9a45c]">✦</span>

            <span className="text-[12px] font-medium tracking-wide text-white sm:text-[13px]">
              Elegant accommodation in Kigali
            </span>
          </div>

          <h1 className="mt-5 max-w-[700px] font-serif text-[38px] font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[54px]">
            <span className="hero-item hero-delay-2 block opacity-0">
              Your Stay. Your Comfort.
            </span>

            <span className="hero-item hero-delay-3 block text-[#c9a45c] opacity-0">
              Velvet Suites.
            </span>
          </h1>

          <p className="hero-item hero-delay-4 mt-4 max-w-[650px] text-[15px] leading-6 text-gray-200 opacity-0 sm:text-[16px]">
            Experience comfort, elegance and warm hospitality at Velvet Suites
            in Kigali. Choose the location that is most convenient for your
            stay.
          </p>
        </div>
      </div>

      {/* Centered branch cards */}
      <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center px-4">
        <div className="branch-cards grid w-full max-w-[700px] grid-cols-2 gap-3 opacity-0 sm:gap-5">
          {/* Remera */}
          <a
            href="https://www.remera.velvetsuites.rw/"
            className="group flex min-h-[105px] flex-col items-center justify-center rounded-[20px] border border-white/20 bg-black/65 px-4 py-4 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c] hover:bg-[#4a0000]/90 sm:min-h-[115px] sm:px-6"
          >
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#c9a45c] sm:text-[10px]">
              Velvet Suites
            </p>

            <h3 className="mt-1 font-serif text-[18px] text-white sm:text-[24px]">
              Remera
            </h3>

            <p className="mt-1 hidden text-[12px] text-gray-300 sm:block">
              10 KG 111 Street, Kigali
            </p>

            <div className="mt-2 flex items-center justify-center gap-2 text-[10px] font-semibold text-white sm:text-[12px]">
              Visit Remera
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </a>

          {/* Kimironko */}
          <a
            href="https://www.kimironko.velvetsuites.rw/"
            className="group flex min-h-[105px] flex-col items-center justify-center rounded-[20px] border border-white/20 bg-black/65 px-4 py-4 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c] hover:bg-[#4a0000]/90 sm:min-h-[115px] sm:px-6"
          >
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#c9a45c] sm:text-[10px]">
              Velvet Suites
            </p>

            <h3 className="mt-1 font-serif text-[18px] text-white sm:text-[24px]">
              Kimironko
            </h3>

            <p className="mt-1 hidden text-[12px] text-gray-300 sm:block">
              Kimironko, Kigali
            </p>

            <div className="mt-2 flex items-center justify-center gap-2 text-[10px] font-semibold text-white sm:text-[12px]">
              Visit Kimironko
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes branchFadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-item {
          animation: heroFadeUp 0.8s ease-out forwards;
        }

        .hero-delay-1 {
          animation-delay: 0.1s;
        }

        .hero-delay-2 {
          animation-delay: 0.25s;
        }

        .hero-delay-3 {
          animation-delay: 0.4s;
        }

        .hero-delay-4 {
          animation-delay: 0.55s;
        }

        .branch-cards {
          animation: branchFadeUp 0.9s ease-out 0.8s forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-item,
          .branch-cards {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
