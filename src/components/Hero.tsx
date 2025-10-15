"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // Track mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Create smooth spring animations for mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isHovered) return;
      
      // Get viewport dimensions
      const { innerWidth, innerHeight } = window;
      
      // Normalize mouse position to -1 to 1 range
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHovered, mouseX, mouseY]);

  const floatingImages = [
    {
      src: "/attieke.jpg",
      className: "hidden sm:block absolute max-lg:-top-40 max-xl:-top-30 top-8 left-4 md:left-10 xl:left-20 rotate-[-6deg] z-0",
      delay: 0.2,
      parallaxStrength: 15, // How much it moves
    },
    {
      src: "/salade.jpg",
      className: "hidden sm:block absolute max-lg:-top-40 max-xl:-top-30 top-8 right-4 md:right-10 xl:right-20 rotate-[6deg] z-0",
      delay: 0.3,
      parallaxStrength: 20,
    },
    {
      src: "/plat-de-riz.jpg",
      className: "hidden lg:block absolute top-1/2 -translate-y-1/2 left-0 sm:left-2 md:-left-10 xl:left-10 rotate-[4deg] z-[5]",
      delay: 0.4,
      parallaxStrength: 25,
    },
    {
      src: "/plat-de-spaghetti.jpg",
      className: "hidden lg:block absolute top-1/2 -translate-y-1/2 right-0 sm:right-2 md:-right-10 xl:right-10 rotate-[-4deg] z-[5]",
      delay: 0.5,
      parallaxStrength: 22,
    },
    {
      src: "/plat-de-tchep.jpg",
      className: "hidden md:block absolute max-xl:-bottom-30 bottom-8 right-6 xl:right-16 rotate-[2deg] z-0",
      delay: 0.6,
      parallaxStrength: 18,
    },
    {
      src: "/livraison.jpg",
      className: "hidden md:block absolute max-xl:-bottom-30 bottom-8 left-6 xl:left-16 rotate-[-2deg] z-0",
      delay: 0.7,
      parallaxStrength: 16,
    },
  ];

  // Create parallax transforms for all images (must be outside of map to follow Rules of Hooks)
  const x0 = useTransform(smoothMouseX, [-1, 1], [-15, 15]);
  const y0 = useTransform(smoothMouseY, [-1, 1], [-15, 15]);
  const x1 = useTransform(smoothMouseX, [-1, 1], [-20, 20]);
  const y1 = useTransform(smoothMouseY, [-1, 1], [-20, 20]);
  const x2 = useTransform(smoothMouseX, [-1, 1], [-25, 25]);
  const y2 = useTransform(smoothMouseY, [-1, 1], [-25, 25]);
  const x3 = useTransform(smoothMouseX, [-1, 1], [-22, 22]);
  const y3 = useTransform(smoothMouseY, [-1, 1], [-22, 22]);
  const x4 = useTransform(smoothMouseX, [-1, 1], [-18, 18]);
  const y4 = useTransform(smoothMouseY, [-1, 1], [-18, 18]);
  const x5 = useTransform(smoothMouseX, [-1, 1], [-16, 16]);
  const y5 = useTransform(smoothMouseY, [-1, 1], [-16, 16]);

  const parallaxTransforms = [
    { x: x0, y: y0 },
    { x: x1, y: y1 },
    { x: x2, y: y2 },
    { x: x3, y: y3 },
    { x: x4, y: y4 },
    { x: x5, y: y5 },
  ];

  return (
    <section 
      className="min-h-screen bg-background bg-grid-animated flex items-center pt-20 sm:pt-0"
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-full max-w-7xl mx-auto">
        {/* Floating decorative images */}
        <div className="pointer-events-none select-none absolute inset-0">
          {floatingImages.map((img, index) => (
            <motion.div
              key={img.src}
              className={img.className}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: img.delay,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              style={!isMobile ? {
                x: parallaxTransforms[index].x,
                y: parallaxTransforms[index].y,
              } : {}}
              whileHover={!isMobile ? { scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 } : {}}
            >
              <Image
                src={img.src}
                alt=""
                width={180}
                height={180}
                sizes="(min-width: 1280px) 180px, (min-width: 768px) 160px, 128px"
                className="rounded-xl drop-shadow-xl"
                aria-hidden
              />
            </motion.div>
          ))}
        </div>

        {/* Center content */}
        <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center !z-10 relative">
          <motion.div
            className="mb-3 sm:mb-4 flex justify-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--foreground)] to-[var(--primary)] text-background px-2.5 sm:px-3 py-1 text-xs font-semibold tracking-wide uppercase shadow-lg ring-1 ring-black/10">
              Nouveau
            </span>
          </motion.div>
          
          <motion.h1
            className="heading text-primary px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Planifiez votre repas, recevez-le à l&apos;heure exacte.
          </motion.h1>
          
          <motion.p
            className="mt-3 sm:mt-4 text-foreground-90 text-sm sm:text-base lg:text-lg px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Dites adieu aux files d&apos;attente sous le soleil et aux &quot;désolé, c&apos;est épuisé&quot;. Commandez à 8h pour 12h, payez en ligne, et profitez de votre déjeuner livré directement.
          </motion.p>
          
          <motion.div
            className="mt-6 sm:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.a
              href="#get-started"
              className="inline-flex items-center justify-center rounded-full bg-primary text-background px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold cursor-pointer shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Commencer maintenant
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
