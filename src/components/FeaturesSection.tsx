import Image from "next/image";

export function FeaturesSection() {
  const features = [
    {
      image:"/planification-facile.png",
      title: "Planification facile",
      desc: "Choisissez votre repas et l'heure de livraison dès le matin.",
    },
    {
      image:"/paiement-securise.png",
      title: "Paiement sécurisé",
      desc: "Payez en ligne et oubliez les files d'attente.",
    },
    {
      image:"/livraison-a-l-heure.png",
      title: "Livraison à l'heure",
      desc: "Votre repas arrive pile poil, frais et chaud.",
    },
    {
      image:"/abonnements-flexibles.png",
      title: "Abonnements flexibles",
      desc: "Planifiez pour la semaine et économisez en temps et argent.",
    },
  ];

  return (
    <section id="features" className="bg-background py-16 sm:py-24">
      <div className="w-full max-w-3xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="heading text-primary">Ce qui rend notre service unique</h2>
        <p className="mt-4 text-foreground-90">
          Nous combinons simplicité, fiabilité et gain de temps pour vous offrir une expérience de repas sans frictions.
        </p>
      </div>
      <div className="mt-10 sm:mt-14 w-full max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10">
        {features.map((f) => (
          <article
            key={f.title}
            className="flex flex-col rounded-xl border border-foreground/15 overflow-hidden bg-background shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {/* Feature image */}
            <div className="aspect-[4/3] bg-foreground/10 relative">
              <Image
                src={f.image}
                alt={f.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain p-6"
                priority={false}
              />
            </div>
            <div className="p-5 bg-foreground">
              <h3 className="heading text-background text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-background-90">{f.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
