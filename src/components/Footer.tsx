"use client";

import { Instagram, Twitter, Youtube } from "lucide-react";
import { motion } from "framer-motion";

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
    <footer id="contact" className="bg-background pt-12 sm:pt-16 lg:pt-20">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {columns.map((col, idx) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <h4 className="heading text-foreground text-sm font-semibold mb-3">
                {col.heading}
              </h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <a className="text-sm text-foreground-90 hover:opacity-80 transition-opacity" href="#">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 sm:mt-12 divider" />

        <motion.div
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="heading text-primary font-black text-3xl sm:text-4xl lg:text-5xl">Andunu</div>
          <div className="flex items-center gap-3">
            {/* Social placeholders */}
            <motion.a
              aria-label="Instagram"
              href="#"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Instagram className="h-4 w-4 text-foreground" strokeWidth={2} aria-hidden />
            </motion.a>
            <motion.a
              aria-label="X"
              href="#"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              title="Twitter / X"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Twitter className="h-4 w-4 text-foreground" strokeWidth={2} aria-hidden />
            </motion.a>
            <motion.a
              aria-label="YouTube"
              href="#"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Youtube className="h-4 w-4 text-foreground" strokeWidth={2} aria-hidden />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
