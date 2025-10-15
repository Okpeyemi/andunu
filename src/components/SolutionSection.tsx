"use client";

import { motion } from "framer-motion";

export function SolutionSection() {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-24">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-primary pattern-grid"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] as const }}
        >
          <div className="relative z-[1] px-4 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-16 text-center">
            <motion.h2
              className="heading text-background"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Avec Andunu, c&apos;est simple et fiable.
            </motion.h2>
            <motion.p
              className="mt-4 max-w-3xl mx-auto text-background-90"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Planifiez votre repas à l&apos;avance, choisissez l&apos;heure exacte, payez en un clic, et recevez-le directement où vous voulez. Plus de stress, juste du temps gagné.
            </motion.p>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.button
                type="button"
                className="inline-flex items-center justify-center rounded-full bg-background text-primary px-6 py-3 text-base font-semibold cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                Découvrir la solution
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
