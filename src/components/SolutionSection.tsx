export function SolutionSection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-primary pattern-grid">
          <div className="relative z-[1] px-6 sm:px-12 py-12 sm:py-16 text-center">
            <h2 className="heading text-background">
              Avec Andunu, c'est simple et fiable.
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-background-90">
              Planifiez votre repas à l'avance, choisissez l'heure exacte, payez en un clic, et recevez-le directement où vous voulez. Plus de stress, juste du temps gagné.
            </p>
            <div className="mt-8">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full bg-background text-primary px-6 py-3 text-base font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Découvrir la solution
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
