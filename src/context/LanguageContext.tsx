"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ta";

type Translations = {
  [key: string]: {
    en: string;
    ta: string;
  };
};

const translations: Translations = {
  // Navigation
  navHome: { en: "Home", ta: "முகப்பு" },
  navAbout: { en: "About Us", ta: "எங்களைப் பற்றி" },
  navGallery: { en: "Gallery", ta: "புகைப்படங்கள்" },
  navFacilities: { en: "Facilities", ta: "வசதிகள்" },
  navEvents: { en: "Events", ta: "நிகழ்ச்சிகள்" },
  navBooking: { en: "Booking", ta: "பதிவு" },
  navContact: { en: "Contact", ta: "தொடர்பு" },
  btnBookNow: { en: "Book Now", ta: "இப்போதே பதிவு செய்" },

  // Hero Section
  heroTitle: { en: "Celebrate Your Most Beautiful Moments", ta: "உங்கள் மிக அழகான தருணங்களைக் கொண்டாடுங்கள்" },
  heroSubtitle: { en: "Premium Wedding Hall • Udumalpet", ta: "பிரீமியம் திருமண மண்டபம் • உடுமலைப்பேட்டை" },
  heroDesc: { en: "A premium wedding hall and event venue in Udumalpet designed to create unforgettable celebrations for weddings, receptions, engagements, corporate events, and family gatherings.", ta: "திருமணம், வரவேற்பு, நிச்சயதார்த்தம், கார்ப்பரேட் நிகழ்வுகள் மற்றும் குடும்ப விழாக்கள் என மறக்க முடியாத கொண்டாட்டங்களை உருவாக்க வடிவமைக்கப்பட்ட உடுமலைப்பேட்டையின் பிரீமியம் திருமண மண்டபம்." },
  btnBookVisit: { en: "Book a Visit", ta: "நேரில் பார்வையிட" },
  btnExploreGallery: { en: "Explore Gallery", ta: "புகைப்படங்களை பார்க்க" },
  btnWhatsAppEnquiry: { en: "WhatsApp Enquiry", ta: "வாட்ஸ்அப் விசாரணை" },

  // Trust Badges
  badgeReviews: { en: "189+ Google Reviews", ta: "189+ கூகிள் மதிப்பீடுகள்" },
  badgeLocation: { en: "Prime Location", ta: "முக்கிய இடம்" },
  badgeParking: { en: "Large Parking (150+ Cars)", ta: "பெரிய வாகன நிறுத்துமிடம் (150+ கார்கள்)" },
  badgeDining: { en: "Premium Dining", ta: "அதிநவீன உணவு கூடம்" },

  // Call to action
  checkAvailability: { en: "Check Availability", ta: "கிடைக்கும் தேதியைச் சரிபார்" },
  eventType: { en: "Event Type", ta: "நிகழ்ச்சி வகை" },
  eventDate: { en: "Event Date", ta: "நிகழ்ச்சி தேதி" },
  guestsCount: { en: "Guests Count", ta: "விருந்தினர்கள் எண்ணிக்கை" },
  selectEvent: { en: "Select Event", ta: "தேர்ந்தெடுங்கள்" },
  
  // Footer
  footerDesc: { en: "Create unforgettable celebrations in our premium wedding venue in Udumalaipettai.", ta: "உடுமலைப்பேட்டையில் உள்ள எங்களது பிரீமியம் திருமண மண்டபத்தில் மறக்க முடியாத கொண்டாட்டங்களை உருவாக்குங்கள்." },
  businessHours: { en: "Business Hours", ta: "வேலை நேரம்" },
  allDays: { en: "Open All Days (24/7 for events)", ta: "அனைத்து நாட்களும் திறந்திருக்கும்" },
  quickLinks: { en: "Quick Links", ta: "விரைவான இணைப்புகள்" },
};

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("demo_lang") as Language;
    if (saved === "en" || saved === "ta") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("demo_lang", lang);
  };

  const t = (key: string): string => {
    if (!translations[key]) {
      return key;
    }
    return translations[key][language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
