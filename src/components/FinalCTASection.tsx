export function FinalCTASection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-primary pattern-grid">
          <div className="relative z-[1] px-6 sm:px-12 py-12 sm:py-16 text-center">
            <h2 className="heading text-background">Prêt à gagner du temps ?</h2>
            <p className="mt-4 text-background-90">
              Inscrivez-vous gratuitement et planifiez votre premier repas.
            </p>
            <div className="mt-8">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full bg-background text-primary px-7 py-3.5 text-base sm:text-lg font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                S'inscrire maintenant
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
