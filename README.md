# 🍽️ Andunu - Planifiez votre repas, recevez-le à l'heure exacte

<div align="center">

![Andunu Logo](public/logo.png)

**Service de livraison de repas planifiée**

Dites adieu aux files d'attente. Commandez à 8h pour 12h, payez en ligne, et profitez de votre déjeuner livré directement.

[![Next.js](https://img.shields.io/badge/Next.js-15.5.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Latest-ff69b4?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

[Demo](https://andunu.com) • [Documentation](#documentation) • [Contribuer](#contribuer)

</div>

---

## 📋 Table des matières

- [À propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Stack Technique](#-stack-technique)
- [Installation](#-installation)
- [Développement](#-développement)
- [Build & Déploiement](#-build--déploiement)
- [Structure du Projet](#-structure-du-projet)
- [SEO & Performance](#-seo--performance)
- [Animations](#-animations)
- [Responsive Design](#-responsive-design)
- [Contribuer](#-contribuer)
- [License](#-license)

---

## 🎯 À propos

**Andunu** est une plateforme web moderne de livraison de repas planifiée qui révolutionne l'expérience du déjeuner. Notre mission est simple : **éliminer les files d'attente et garantir que votre repas arrive exactement quand vous le souhaitez**.

### Le Problème

- ⏰ Perdre des heures précieuses chaque semaine en files d'attente
- 😤 Risquer d'entendre "c'est épuisé" après avoir patienté
- ☀️ Attendre sous le soleil brûlant

### Notre Solution

- 📅 **Planification facile** - Choisissez votre repas et l'heure de livraison dès le matin
- 💳 **Paiement sécurisé** - Payez en ligne et oubliez les files d'attente
- 🚚 **Livraison à l'heure** - Votre repas arrive pile poil, frais et chaud
- 📦 **Abonnements flexibles** - Planifiez pour la semaine et économisez

---

## ✨ Fonctionnalités

### 🎨 Interface Utilisateur
- ✅ Design moderne et épuré
- ✅ Animations fluides avec Framer Motion
- ✅ Effet parallaxe interactif sur le Hero
- ✅ Micro-interactions sur tous les éléments cliquables
- ✅ Transitions douces entre les sections

### 📱 Responsive & Mobile-First
- ✅ Breakpoints optimisés (mobile, tablet, desktop)
- ✅ Menu hamburger animé pour mobile
- ✅ Touch targets minimum 44x44px
- ✅ Désactivation du parallaxe sur mobile pour les performances
- ✅ Images responsive avec Next.js Image

### 🚀 Performance
- ✅ Static Site Generation (SSG)
- ✅ Code splitting automatique
- ✅ Lazy loading des images
- ✅ Optimisation des fonts (Google Fonts)
- ✅ First Load JS: 170 kB
- ✅ Build time: ~30s

### 🔍 SEO Optimisé
- ✅ Meta tags complets (title, description, keywords)
- ✅ Open Graph pour réseaux sociaux
- ✅ Twitter Cards
- ✅ Schema.org (JSON-LD)
- ✅ Sitemap.xml automatique
- ✅ robots.txt configuré
- ✅ Canonical URLs
- ✅ PWA ready (manifest.json)

### ♿ Accessibilité
- ✅ HTML5 sémantique
- ✅ ARIA labels
- ✅ Heading hierarchy
- ✅ Alt text sur toutes les images
- ✅ Support prefers-reduced-motion
- ✅ Support prefers-contrast

---

## 🛠️ Stack Technique

### Frontend
- **Framework:** [Next.js 15.5.5](https://nextjs.org/) (App Router + Turbopack)
- **UI Library:** [React 19.1.0](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

### UI Components
- **Radix UI:** Composants accessibles headless
  - Dialog
  - Label
  - Slot

### Fonts
- **Headings:** [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts)
- **Body:** [Open Sans](https://fonts.google.com/specimen/Open+Sans) (Google Fonts)

### Outils de Développement
- **Linting:** ESLint 9
- **Package Manager:** npm
- **Build Tool:** Turbopack

---

## 📦 Installation

### Prérequis
- Node.js 20+ 
- npm, yarn, pnpm ou bun

### Étapes

1. **Cloner le repository**
```bash
git clone https://github.com/votre-username/andunu.git
cd andunu
```

2. **Installer les dépendances**
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

4. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

---

## 💻 Développement

### Scripts disponibles

```bash
# Développement avec Turbopack
npm run dev

# Build de production
npm run build

# Démarrer le serveur de production
npm start

# Linter
npm run lint
```

### Variables d'environnement

Créez un fichier `.env.local` à la racine :

```env
# Site URL
NEXT_PUBLIC_SITE_URL=https://andunu.com

# Analytics (optionnel)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Structure des composants

```tsx
// Exemple de composant animé
"use client";

import { motion } from "framer-motion";

export function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Contenu */}
    </motion.div>
  );
}
```

---

## 🏗️ Build & Déploiement

### Build de production

```bash
npm run build
```

**Résultats:**
```
Route (app)                    Size  First Load JS
┌ ○ /                         11 kB         170 kB
├ ○ /_not-found                0 B         159 kB
└ ○ /sitemap.xml               0 B            0 B
```

### Déploiement sur Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/votre-username/andunu)

1. Connectez votre repository GitHub
2. Vercel détectera automatiquement Next.js
3. Déployez en un clic !

### Déploiement manuel

```bash
# Build
npm run build

# Démarrer
npm start
```

---

## 📁 Structure du Projet

```
andunu/
├── public/                    # Assets statiques
│   ├── robots.txt            # Configuration SEO
│   ├── manifest.json         # PWA manifest
│   ├── favicon.ico           # Favicon
│   └── *.jpg                 # Images
│
├── src/
│   ├── app/                  # App Router Next.js
│   │   ├── layout.tsx        # Layout principal + SEO
│   │   ├── page.tsx          # Page d'accueil
│   │   ├── globals.css       # Styles globaux
│   │   └── sitemap.ts        # Sitemap dynamique
│   │
│   ├── components/           # Composants React
│   │   ├── Header.tsx        # Header + menu mobile
│   │   ├── Hero.tsx          # Section hero avec parallaxe
│   │   ├── ProblemsSection.tsx
│   │   ├── SolutionSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── FinalCTASection.tsx
│   │   ├── Footer.tsx
│   │   ├── AnimatedSection.tsx  # Composant réutilisable
│   │   └── StructuredData.tsx   # Schema.org JSON-LD
│   │
│   └── lib/
│       └── utils.ts          # Utilitaires (cn, etc.)
│
├── .eslintrc.json            # Configuration ESLint
├── next.config.ts            # Configuration Next.js
├── tailwind.config.ts        # Configuration Tailwind
├── tsconfig.json             # Configuration TypeScript
├── package.json              # Dépendances
└── SEO_CHECKLIST.md          # Checklist SEO
```

---

## 🔍 SEO & Performance

### Meta Tags
- ✅ Title avec template
- ✅ Description optimisée (160 caractères)
- ✅ Keywords ciblés
- ✅ Canonical URLs
- ✅ Open Graph (Facebook/LinkedIn)
- ✅ Twitter Cards

### Structured Data (Schema.org)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Andunu",
  "description": "Service de livraison de repas planifiée"
}
```

Schemas implémentés:
- Organization
- WebSite
- WebPage
- Service
- FAQPage
- OfferCatalog

### Performance Metrics
- **First Load JS:** 170 kB
- **Build Time:** ~30s
- **Static Pages:** 6
- **Lighthouse Score:** 90+ (cible)

### Fichiers SEO
- `/robots.txt` - Configuration crawlers
- `/sitemap.xml` - Sitemap automatique
- `/manifest.json` - PWA manifest

---

## 🎬 Animations

### Technologies
- **Framer Motion** pour toutes les animations
- **Spring physics** pour les interactions
- **Scroll-triggered** animations avec `useInView`

### Types d'animations

#### Hero Section
```tsx
// Parallaxe interactif suivant la souris
const x = useTransform(smoothMouseX, [-1, 1], [-20, 20]);
const y = useTransform(smoothMouseY, [-1, 1], [-20, 20]);
```

#### Stagger Effect
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};
```

#### Micro-interactions
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
>
  Cliquez-moi
</motion.button>
```

### Optimisations
- ✅ Désactivation sur mobile (`prefers-reduced-motion`)
- ✅ Animations `once: true` pour éviter les répétitions
- ✅ Easing personnalisé: `[0.25, 0.4, 0.25, 1]`

---

## 📱 Responsive Design

### Breakpoints

| Breakpoint | Taille | Usage |
|------------|--------|-------|
| `sm` | 640px+ | Tablet portrait |
| `md` | 768px+ | Tablet landscape |
| `lg` | 1024px+ | Desktop |
| `xl` | 1280px+ | Large desktop |

### Espacements Adaptatifs

```tsx
// Mobile → Tablet → Desktop
className="py-12 sm:py-16 lg:py-24"
className="px-4 sm:px-6 lg:px-8"
className="gap-4 sm:gap-6 lg:gap-10"
```

### Menu Mobile
- Menu hamburger animé
- Overlay avec backdrop blur
- Navigation en colonne
- Fermeture automatique au clic

### Optimisations Mobile
- Touch targets 44x44px minimum
- Font-size 16px (évite le zoom iOS)
- Parallaxe désactivé < 768px
- Images responsive avec `sizes`

---

## 🤝 Contribuer

Les contributions sont les bienvenues ! Voici comment participer :

1. **Fork** le projet
2. **Créer** une branche (`git checkout -b feature/AmazingFeature`)
3. **Commit** vos changements (`git commit -m 'Add AmazingFeature'`)
4. **Push** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir** une Pull Request

### Guidelines

- Suivre les conventions TypeScript
- Ajouter des tests si applicable
- Mettre à jour la documentation
- Respecter le style de code (ESLint)

---

## 📄 License

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👥 Équipe

- **Développement:** Andunu Team
- **Design:** Andunu Design Studio
- **SEO:** Optimisé pour Google, Bing, etc.

---

## 📞 Contact

- **Website:** [andunu.com](https://andunu.com)
- **Email:** contact@andunu.com
- **Twitter:** [@andunu](https://twitter.com/andunu)
- **Instagram:** [@andunu](https://instagram.com/andunu)

---

## 🙏 Remerciements

- [Next.js](https://nextjs.org/) - Framework React
- [Vercel](https://vercel.com/) - Hébergement
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Radix UI](https://www.radix-ui.com/) - Composants accessibles
- [Lucide](https://lucide.dev/) - Icônes

---

<div align="center">

**Fait avec ❤️ par l'équipe Andunu**

[⬆ Retour en haut](#-andunu---planifiez-votre-repas-recevez-le-à-lheure-exacte)

</div>
