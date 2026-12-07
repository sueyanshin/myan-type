import React from "react";
import { SEO_FAQS, SeoGuideSection } from "@/components/SeoGuideSection";
import { TypingApp } from "@/components/TypingApp";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        inLanguage: ["my", "en"],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "Built-in Myanmar3 / Pyidaungsu QWERTY keyboard mapper",
          "OS System IME support for Myanmar Unicode",
          "Live WPM, Raw WPM, Syllables Per Minute (SPM), and Accuracy tracking",
          "36 Myanmar proverbs & quotes, 730 curated beginner and standard words, and 8 guided drills",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: SEO_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TypingApp />
      <SeoGuideSection />
    </>
  );
}
