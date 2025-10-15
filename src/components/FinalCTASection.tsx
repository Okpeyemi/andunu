"use client";

import { motion } from "framer-motion";

export function FinalCTASection() {
  return (
    <section className="bg-background py-12 sm:py-16 lg:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-primary pattern-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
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
              Prêt à gagner du temps ?
            </motion.h2>
            <motion.p
              className="mt-4 text-background-90"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Inscrivez-vous gratuitement et planifiez votre premier repas.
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
                className="inline-flex items-center justify-center rounded-full bg-background text-primary px-5 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base lg:text-lg font-semibold cursor-pointer shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                S&apos;inscrire maintenant
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
