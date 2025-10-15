"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1] as const,
      },
    },
  };

  return (
    <section id="features" className="bg-background py-12 sm:py-16 lg:py-24">
      <motion.div
        className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading text-primary">Ce qui rend notre service unique</h2>
        <p className="mt-4 text-foreground-90">
          Nous combinons simplicité, fiabilité et gain de temps pour vous offrir une expérience de repas sans frictions.
        </p>
      </motion.div>
      
      <motion.div
        ref={ref}
        className="mt-8 sm:mt-10 lg:mt-14 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-10"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {features.map((f) => (
          <motion.article
            key={f.title}
            className="flex flex-col rounded-xl border border-foreground/15 overflow-hidden bg-background shadow-sm"
            variants={itemVariants}
            whileHover={{ 
              y: -8, 
              boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
              transition: { duration: 0.3 }
            }}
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
            <div className="p-4 sm:p-5 bg-foreground">
              <h3 className="heading text-background text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-background-90">{f.desc}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
