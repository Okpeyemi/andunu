"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sun, XCircle, Clock, type LucideIcon } from "lucide-react";

export function ProblemsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const problems = [
    "Attendre en file sous le soleil brûlant.",
    "Risquer d'entendre 'C'est terminé' après avoir patienté.",
    "Perdre des heures précieuses chaque semaine.",
  ];

  // Icons mapped in the same order as problems
  const icons: LucideIcon[] = [Sun, XCircle, Clock];

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-24">
      <motion.div
        className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading text-primary">
          Pourquoi perdre du temps pour manger ?
        </h2>
        <p className="mt-4 text-foreground-90">
          Voici les obstacles qui compliquent votre pause déjeuner au quotidien. Nous les supprimons pour vous permettre de manger à l&apos;heure, sans stress.
        </p>
      </motion.div>

      <div ref={ref} className="mt-8 sm:mt-10 lg:mt-14 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3">
          {problems.map((text, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={text}
                className="relative flex flex-col items-center p-4 sm:p-6"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.15,
                  ease: [0.25, 0.4, 0.25, 1] as const,
                }}
              >
              {/* Vertical divider between columns on >=sm */}
              {idx < problems.length - 1 && (
                <span className="hidden sm:block absolute top-6 bottom-6 right-0 w-px bg-primary" aria-hidden />
              )}
              {/* Horizontal divider between rows on mobile */}
              {idx < problems.length - 1 && (
                <span className="sm:hidden mt-6 block h-px w-full bg-primary" aria-hidden />
              )}

              <motion.div
                className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-background"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </motion.div>
              <h3 className="heading text-foreground text-lg sm:text-xl font-semibold text-left">
                {text}
              </h3>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
