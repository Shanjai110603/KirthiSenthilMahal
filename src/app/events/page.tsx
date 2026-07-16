"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { useLanguage } from "@/context/LanguageContext";
import { Heart, Sparkles, Users, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function Events() {
  const { language } = useLanguage();

  const pageTranslations = {
    sub: { en: "Landmark Packages", ta: "முக்கியத் திட்டங்கள்" },
    title: { en: "Wedding & Event Packages", ta: "திருமண மற்றும் நிகழ்வு திட்டங்கள்" },
    desc: { en: "Meticulously planned packages for traditional weddings, receptions, and corporate conferences.", ta: "பாரம்பரிய திருமணங்கள், வரவேற்புகள் மற்றும் கார்ப்பரேட் மாநாடுகளுக்கு உகந்தவாறு வடிவமைக்கப்பட்ட திட்டங்கள்." },
    btnText: { en: "Check Package Availability", ta: "தேதி கிடைக்குமா என சரிபார்" },
    customTitle: { en: "Custom Event Setup", ta: "விருப்பத்திற்கேற்ப வடிவமைப்பு" },
    customDesc: { en: "Need a custom layout for family events, baby showers, engagements, or corporate seminars? We tailor our auditorium configurations to fit your exact seating structure, catering needs, and sound guidelines.", ta: "குடும்ப விழாக்கள், வளைகாப்பு, நிச்சயதார்த்தம் அல்லது கார்ப்பரேட் கருத்தரங்குகளுக்கு தனிப்பயன் தளவமைப்பு தேவையா? உங்கள் இருக்கை அமைப்பு, சமையல் தேவைகள் மற்றும் ஒலி வழிகாட்டுதல்களுக்கு ஏற்ப எங்கள் அரங்க அமைப்பை மாற்றியமைக்கிறோம்." }
  };

  const packages = [
    {
      title: "Traditional Muhurtham Wedding",
      titleTa: "பாரம்பரிய முகூர்த்த திருமணம்",
      priceDesc: "Bespoke Venue Hire Packages",
      priceDescTa: "பிரத்தியேக வாடகைத் திட்டங்கள்",
      icon: <Heart className="w-6 h-6 text-gold" />,
      features: [
        "Full use of A/C Auditorium (1000+ capacity)",
        "Complimentary Deluxe AC Dressing Suites",
        "Leaf Service Dining Hall access (250+ seating)",
        "Full commercial kitchen facilities included",
        "Ample secured inner compound parking (150+ Cars)",
        "Acoustic system and stage lighting support",
      ],
      featuresTa: [
        "குளிரூட்டப்பட்ட அரங்கம் (1000+ இருக்கைகள்)",
        "இலவச ஏசி மணமகன்/மணமகள் அறைகள்",
        "250+ இருக்கைகள் கொண்ட இலைச் சேவை உணவறை",
        "வணிக சமையலறை வசதிகள் சேர்க்கப்பட்டுள்ளது",
        "வளாகத்திற்குள் 150+ கார் பார்க்கிங்",
        "ஒலி அமைப்பு மற்றும் மேடை விளக்குகள் ஆதரவு",
      ],
      idealFor: "Traditional Hindu Weddings, Grand Receptions, and Family Celebrations.",
      idealForTa: "பாரம்பரிய திருமணங்கள், வரவேற்பு மற்றும் குடும்ப விழாக்கள்.",
    },
    {
      title: "Premium Wedding & Reception",
      titleTa: "பிரீமியம் திருமணம் மற்றும் வரவேற்பு",
      priceDesc: "Inclusive Design Packages",
      priceDescTa: "வடிவமைப்புகளுடன் கூடிய திட்டங்கள்",
      icon: <Sparkles className="w-6 h-6 text-gold" />,
      features: [
        "All Standard traditional Muhurtham facilities",
        "Stage flower decoration coordinator support",
        "Exterior facade night lights decoration active",
        "Buffet & leaf serving configurations set up",
        "24/7 dedicated cleaning & sanitizing staff",
        "VIP guest seating layout customized",
      ],
      featuresTa: [
        "அனைத்து அடிப்படை முகூர்த்த மண்டப வசதிகள்",
        "மேடை மலர் அலங்கார ஒருங்கிணைப்பாளர் ஆதரவு",
        "இரவு நேரத்தில் ஒளிரும் வெளிப்புற வண்ண விளக்குகள்",
        "பஃபே மற்றும் இலைச் சேவை வடிவமைப்பு வசதி",
        "24/7 அர்ப்பணிக்கப்பட்ட தூய்மைப் பணியாளர்கள்",
        "விஐபி விருந்தினர்களுக்கான சிறப்பு இருக்கை அமைப்பு",
      ],
      idealFor: "High-end Wedding Celebrations, Multi-batch Receptions, and Grand Banquets.",
      idealForTa: "ஆடம்பர திருமணங்கள், வரவேற்புகள் மற்றும் மாபெரும் விருந்துகள்.",
    },
    {
      title: "Corporate Conferences & Seminars",
      titleTa: "கார்ப்பரேட் மாநாடுகள் மற்றும் கருத்தரங்குகள்",
      priceDesc: "Corporate Custom Hiring",
      priceDescTa: "கார்ப்பரேட் சிறப்புத் திட்டங்கள்",
      icon: <Users className="w-6 h-6 text-gold" />,
      features: [
        "Flexible theatre style seating layout for 800+",
        "Modern high-luminance projector setup assistance",
        "Stage microphones and podium audio active",
        "Complimentary high-speed Wi-Fi availability",
        "Bus parking spots for executive guest transfers",
        "Automatic generator backup for zero power lag",
      ],
      featuresTa: [
        "800+ நபர்களுக்கான திரையரங்கு இருக்கை அமைப்பு",
        "நவீன ப்ரொஜெக்டர் அமைப்பதற்கான உதவி",
        "மேடை மைக்ரோஃபோன்கள் மற்றும் போடியம் ஆடியோ",
        "இலவச அதிவேக வைஃபை வசதி",
        "சொகுசு பேருந்துகளுக்கான பார்க்கிங் இடங்கள்",
        "தடையற்ற ஜெனரேட்டர் மின்சார பேக்கப் வசதி",
      ],
      idealFor: "Annual Corporate Meetings, Product Launches, Seminars, and Award Shows.",
      idealForTa: "வருடாந்திர கார்ப்பரேட் கூட்டங்கள், தயாரிப்பு வெளியீடுகள், கருத்தரங்குகள்.",
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/reception_setup.png')` }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs text-gold uppercase tracking-widest font-bold">
            {language === "en" ? pageTranslations.sub.en : pageTranslations.sub.ta}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide mt-2">
            {language === "en" ? pageTranslations.title.en : pageTranslations.title.ta}
          </h1>
          <p className="text-sm text-brown-100 mt-4 max-w-xl mx-auto italic font-serif-luxury">
            {language === "en" ? pageTranslations.desc.en : pageTranslations.desc.ta}
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                className="bg-ivory/10 border-2 border-gold/15 hover:border-gold/50 rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all bg-white relative"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 text-gold-700 flex items-center justify-center mb-6 border border-gold/20">
                    {pkg.icon}
                  </div>
                  
                  <h3 className="font-serif text-2xl font-bold text-brown-900 leading-tight">
                    {language === "en" ? pkg.title : pkg.titleTa}
                  </h3>
                  <p className="text-xs font-bold text-brown-405 mt-2 italic">
                    {language === "en" ? pkg.priceDesc : pkg.priceDescTa}
                  </p>
                  
                  <div className="h-0.5 bg-gold/15 my-6" />

                  {/* Feature list */}
                  <ul className="space-y-3.5 mb-6 text-xs text-brown-750">
                    {(language === "en" ? pkg.features : pkg.featuresTa).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mr-2.5 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-brown-100">
                  <p className="text-[11px] text-brown-500 mb-4 leading-relaxed italic">
                    <strong>{language === "en" ? "Ideal For:" : "சிறந்தது:"}</strong> {language === "en" ? pkg.idealFor : pkg.idealForTa}
                  </p>
                  
                  <Link href="/booking">
                    <button className="w-full py-3 bg-gold hover:bg-gold-hover text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow flex items-center justify-center space-x-1">
                      <span>{language === "en" ? pageTranslations.btnText.en : pageTranslations.btnText.ta}</span>
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Reminder banner */}
      <section className="py-16 bg-ivory border-t border-gold/15">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <Clock className="w-10 h-10 text-gold mx-auto" />
          <h3 className="font-serif text-2xl font-bold text-brown-900">
            {language === "en" ? pageTranslations.customTitle.en : pageTranslations.customTitle.ta}
          </h3>
          <p className="text-sm text-brown-650 max-w-xl mx-auto leading-relaxed">
            {language === "en" ? pageTranslations.customDesc.en : pageTranslations.customDesc.ta}
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
