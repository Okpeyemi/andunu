import { Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  const columns = [
    {
      heading: "Company",
      links: ["Notre Mission", "Notre Vision", "Notre Histoire", "L'Équipe"],
    },
    // {
    //   heading: "Produit",
    //   links: ["Création de campagnes", "Outils d'automatisation", "A/B Testing"],
    // },
    // {
    //   heading: "Ressources",
    //   links: ["Blog", "Études de cas", "Livres blancs", "eBooks"],
    // },
    {
      heading: "Légal",
      links: ["Politique de confidentialité", "Conditions d'utilisation"],
    },
  ];

  return (
    <footer id="contact" className="bg-background pt-16 sm:pt-20">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex justify-between gap-8"> {/* grid grid-cols-2 sm:grid-cols-4  */}
          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="heading text-foreground text-sm font-semibold mb-3">
                {col.heading}
              </h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <a className="text-sm text-foreground-90 hover:opacity-80" href="#">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 divider" />

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="heading text-primary font-black text-5xl">Andunu</div>
          <div className="flex items-center gap-3">
            {/* Social placeholders */}
            <a
              aria-label="Instagram"
              href="#"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 hover:bg-foreground/5 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Instagram className="h-4 w-4 text-foreground" strokeWidth={2} aria-hidden />
            </a>
            <a
              aria-label="X"
              href="#"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 hover:bg-foreground/5 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              title="Twitter / X"
            >
              <Twitter className="h-4 w-4 text-foreground" strokeWidth={2} aria-hidden />
            </a>
            <a
              aria-label="YouTube"
              href="#"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 hover:bg-foreground/5 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Youtube className="h-4 w-4 text-foreground" strokeWidth={2} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
