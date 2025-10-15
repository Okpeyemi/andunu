"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

export function FinalCTASection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    try {
      setStatus("loading");
      // TODO: Replace with your real API endpoint or integration
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  };
  return (
    <section id="get-started" className="bg-background py-12 sm:py-16 lg:py-24">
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
            <motion.form
              onSubmit={onSubmit}
              className="mt-8 mx-auto w-full max-w-xl flex flex-col sm:flex-row items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Entrez votre adresse email"
                className="w-full rounded-full px-5 py-3 text-sm sm:text-base outline-none border border-background/30 bg-background text-primary placeholder:text-primary/70 focus:ring-2 focus:ring-background/70"
              />
              <motion.button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center rounded-full bg-background text-primary px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold cursor-pointer shadow-lg disabled:opacity-70"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {status === "loading" ? "Envoi..." : "S'inscrire"}
              </motion.button>
            </motion.form>

            {status === "success" && (
              <motion.p
                className="mt-3 text-sm text-background"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Merci ! Nous vous contacterons très vite.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                className="mt-3 text-sm text-background"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Veuillez entrer une adresse email valide.
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
