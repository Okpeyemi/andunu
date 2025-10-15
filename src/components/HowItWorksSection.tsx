"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
    <section id="how" className="bg-background py-12 sm:py-16 lg:py-24">
      <motion.div
        className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading text-primary">En 3 étapes simples</h2>
        <p className="mt-4 text-foreground-90">
          Planifiez, payez en toute sécurité, et recevez à l&apos;heure exacte — c&apos;est tout.
        </p>
      </motion.div>

      <div ref={ref} className="mt-8 sm:mt-10 lg:mt-14 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {steps.map((s, idx) => (
          <motion.div
            key={s.title}
            className="relative rounded-xl border border-foreground/15 p-4 sm:p-6 text-left bg-background"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: idx * 0.2,
              ease: [0.25, 0.4, 0.25, 1] as const,
            }}
            whileHover={{
              y: -8,
              boxShadow: "0 10px 25px -5px rgb(0 0 0 / 0.1)",
              transition: { duration: 0.3 },
            }}
          >
            {/* Divider between columns on >=sm */}
            {idx < steps.length - 1 && (
              <span className="hidden sm:block absolute top-6 bottom-6 right-[-16px] w-px bg-foreground/20" aria-hidden />
            )}
            <motion.div
              className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background heading"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {s.num}
            </motion.div>
            <h3 className="heading text-foreground text-lg sm:text-xl font-semibold">
              {s.title}
            </h3>
            <p className="mt-2 text-foreground-90 text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
