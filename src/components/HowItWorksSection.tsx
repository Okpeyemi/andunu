export function HowItWorksSection() {
  const steps = [
    {
      title: "Choisissez et planifiez",
      desc:
        "À 8h, sélectionnez votre repas pour 12h via notre app ou site.",
      num: 1,
    },
    {
      title: "Payez en sécurité",
      desc: "Confirmez avec votre carte ou wallet, sans frais cachés.",
      num: 2,
    },
    {
      title: "Recevez et savourez",
      desc:
        "À 12h pile, votre livraison arrive – frais et prêt à déguster.",
      num: 3,
    },
  ];

  return (
    <section id="how" className="bg-background py-16 sm:py-24">
      <div className="w-full max-w-3xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="heading text-primary">En 3 étapes simples</h2>
        <p className="mt-4 text-foreground-90">
          Planifiez, payez en toute sécurité, et recevez à l'heure exacte — c'est tout.
        </p>
      </div>

      <div className="mt-10 sm:mt-14 w-full max-w-5xl mx-auto px-6 sm:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        {steps.map((s, idx) => (
          <div key={s.title} className="relative rounded-xl border border-foreground/15 p-6 text-left bg-background">
            {/* Divider between columns on >=sm */}
            {idx < steps.length - 1 && (
              <span className="hidden sm:block absolute top-6 bottom-6 right-[-16px] w-px bg-foreground/20" aria-hidden />
            )}
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background heading">
              {s.num}
            </div>
            <h3 className="heading text-foreground text-lg sm:text-xl font-semibold">
              {s.title}
            </h3>
            <p className="mt-2 text-foreground-90 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
