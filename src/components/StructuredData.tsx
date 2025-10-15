export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://andunu.com/#organization",
        "name": "Andunu",
        "url": "https://andunu.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://andunu.com/logo.png",
          "width": 512,
          "height": 512
        },
        "description": "Service de livraison de repas planifiée. Commandez à l'avance et recevez votre repas à l'heure exacte.",
        "sameAs": [
          "https://twitter.com/andunu",
          "https://instagram.com/andunu",
          "https://youtube.com/@andunu"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://andunu.com/#website",
        "url": "https://andunu.com",
        "name": "Andunu",
        "description": "Planifiez votre repas, recevez-le à l'heure exacte",
        "publisher": {
          "@id": "https://andunu.com/#organization"
        },
        "inLanguage": "fr-FR"
      },
      {
        "@type": "WebPage",
        "@id": "https://andunu.com/#webpage",
        "url": "https://andunu.com",
        "name": "Andunu - Planifiez votre repas, recevez-le à l'heure exacte",
        "isPartOf": {
          "@id": "https://andunu.com/#website"
        },
        "about": {
          "@id": "https://andunu.com/#organization"
        },
        "description": "Dites adieu aux files d'attente. Commandez à 8h pour 12h, payez en ligne, et profitez de votre déjeuner livré directement.",
        "inLanguage": "fr-FR"
      },
      {
        "@type": "Service",
        "serviceType": "Livraison de repas planifiée",
        "provider": {
          "@id": "https://andunu.com/#organization"
        },
        "areaServed": {
          "@type": "Country",
          "name": "France"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Services de livraison",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Planification de repas",
                "description": "Choisissez votre repas et l'heure de livraison dès le matin"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Paiement sécurisé",
                "description": "Payez en ligne et oubliez les files d'attente"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Livraison à l'heure",
                "description": "Votre repas arrive pile poil, frais et chaud"
              }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Comment fonctionne Andunu ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Andunu vous permet de planifier votre repas à l'avance. Commandez à 8h pour 12h, payez en ligne, et recevez votre déjeuner livré directement à l'heure exacte."
            }
          },
          {
            "@type": "Question",
            "name": "Quels sont les avantages d'Andunu ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Avec Andunu, vous évitez les files d'attente, vous êtes sûr d'avoir votre repas (pas de 'c'est épuisé'), et vous gagnez du temps précieux chaque jour."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
