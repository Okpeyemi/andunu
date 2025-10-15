import Image from "next/image";

export function Hero() {
  return (
    <section className="min-h-screen bg-background bg-grid-animated flex items-center">
      <div className="relative w-full max-w-7xl mx-auto">
        {/* Floating decorative images */}
        <div className="pointer-events-none select-none absolute inset-0">
          {/* Top-left: fast-delivery */}
          <div className="hidden sm:block absolute top-8 left-4 md:left-10 xl:left-20 rotate-[-6deg] z-0">
            <Image
              src="/attieke.jpg"
              alt=""
              width={180}
              height={180}
              sizes="(min-width: 1280px) 180px, (min-width: 768px) 160px, 128px"
              className="rounded-xl drop-shadow-xl"
              aria-hidden
            />
          </div>
          {/* Top-right: salade */}
          <div className="hidden sm:block absolute top-8 right-4 md:right-10 xl:right-20 rotate-[6deg] z-0">
            <Image
              src="/salade.jpg"
              alt=""
              width={180}
              height={180}
              sizes="(min-width: 1280px) 180px, (min-width: 768px) 160px, 128px"
              className="rounded-xl drop-shadow-xl"
              aria-hidden
            />
          </div>
          {/* Mid-left: plat-de-riz (above top/bottom images) */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-0 sm:left-2 md:left-6 xl:left-10 rotate-[4deg] z-[5]">
            <Image
              src="/plat-de-riz.jpg"
              alt=""
              width={180}
              height={180}
              sizes="(min-width: 1280px) 180px, (min-width: 1024px) 160px, 140px"
              className="rounded-xl drop-shadow-2xl"
              aria-hidden
            />
          </div>
          {/* Mid-right: plat-de-spaghetti (above top/bottom images) */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-0 sm:right-2 md:right-6 xl:right-10 rotate-[-4deg] z-[5]">
            <Image
              src="/plat-de-spaghetti.jpg"
              alt=""
              width={180}
              height={180}
              sizes="(min-width: 1280px) 180px, (min-width: 1024px) 160px, 140px"
              className="rounded-xl drop-shadow-2xl"
              aria-hidden
            />
          </div>
          {/* Bottom-right: plat-de-tchep */}
          <div className="hidden md:block absolute bottom-8 right-6 xl:right-16 rotate-[2deg] z-0">
            <Image
              src="/plat-de-tchep.jpg"
              alt=""
              width={180}
              height={180}
              sizes="(min-width: 1280px) 180px, (min-width: 768px) 160px, 128px"
              className="rounded-xl drop-shadow-2xl"
              aria-hidden
            />
          </div>
          
          {/* Bottom-left: livraison */}
          <div className="hidden md:block absolute bottom-8 left-6 xl:left-16 rotate-[-2deg] z-0">
            <Image
              src="/livraison.jpg"
              alt=""
              width={180}
              height={180}
              sizes="(min-width: 1280px) 180px, (min-width: 768px) 160px, 128px"
              className="rounded-xl drop-shadow-2xl"
              aria-hidden
            />
          </div>
        </div>

        {/* Center content */}
        <div className="w-full max-w-3xl mx-auto px-6 sm:px-8 text-center !z-10 relative">
          <div className="mb-4 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--foreground)] to-[var(--primary)] text-background px-3 py-1 text-xs font-semibold tracking-wide uppercase shadow-lg ring-1 ring-black/10">
              Nouveau
            </span>
          </div>
          <h1 className="heading text-primary">
            Planifiez votre repas, recevez-le à l'heure exacte.
          </h1>
          <p className="mt-4 text-foreground-90 text-base sm:text-lg">
            Dites adieu aux files d'attente sous le soleil et aux "désolé, c'est épuisé". Commandez à 8h pour 12h, payez en ligne, et profitez de votre déjeuner livré directement.
          </p>
          <div className="mt-8">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-primary text-background px-6 py-3 text-base font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Commencer maintenant
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
