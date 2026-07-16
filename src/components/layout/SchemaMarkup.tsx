"use client";

import React from "react";

export const SchemaMarkup: React.FC = () => {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    "name": "Kirthi Senthil Mahal",
    "image": [
      "https://kirthisenthilmahal.com/images/exterior_view.png",
      "https://kirthisenthilmahal.com/images/wedding_stage.png"
    ],
    "@id": "https://kirthisenthilmahal.com/#venue",
    "url": "https://kirthisenthilmahal.com",
    "telephone": "+919092963939",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Dhali Road, Pallapalayam",
      "addressLocality": "Udumalaipettai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "642112",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 10.5507315,
      "longitude": 77.2346985
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.6",
      "reviewCount": "189",
      "bestRating": "5",
      "worstRating": "1"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the guest seating capacity of Kirthi Senthil Mahal?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The main air-conditioned auditorium of Kirthi Senthil Mahal can comfortably seat over 1000 guests, making it ideal for grand weddings, receptions, and large gatherings."
        }
      },
      {
        "@type": "Question",
        "name": "How many guests can the dining hall accommodate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our dining hall is separate and accommodates over 250 guests per batch. It is fully structured to support traditional South Indian leaf-service meals and buffet catering format."
        }
      },
      {
        "@type": "Question",
        "name": "Is secure car parking available at the venue?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide secure inner compound parking spaces capable of accommodating over 150 cars and multiple luxury buses with CCTV security surveillance."
        }
      },
      {
        "@type": "Question",
        "name": "Does the wedding hall provide automatic generator backup?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Kirthi Senthil Mahal is equipped with a high-capacity diesel generator that provides 24/7 automatic power backup within seconds of any power interruption, ensuring continuous AC and lighting."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
};
