export function ProblemsSection() {
  const problems = [
    "Attendre en file sous le soleil brûlant.",
    "Risquer d'entendre 'C'est terminé' après avoir patienté.",
    "Perdre des heures précieuses chaque semaine.",
  ];

  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="w-full max-w-3xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="heading text-primary">
          Pourquoi perdre du temps pour manger ?
        </h2>
        <p className="mt-4 text-foreground-90">
          Voici les obstacles qui compliquent votre pause déjeuner au quotidien. Nous les supprimons pour vous permettre de manger à l'heure, sans stress.
        </p>
      </div>

      <div className="mt-10 sm:mt-14 w-full max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3">
          {problems.map((text, idx) => (
            <div key={text} className="relative flex flex-col items-center p-6">
              {/* Vertical divider between columns on >=sm */}
              {idx < problems.length - 1 && (
                <span className="hidden sm:block absolute top-6 bottom-6 right-0 w-px bg-primary" aria-hidden />
              )}
              {/* Horizontal divider between rows on mobile */}
              {idx < problems.length - 1 && (
                <span className="sm:hidden mt-6 block h-px w-full bg-primary" aria-hidden />
              )}

              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-background">
                <span className="heading" aria-hidden>
                  !
                </span>
              </div>
              <h3 className="heading text-foreground text-lg sm:text-xl font-semibold text-left">
                {text}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
