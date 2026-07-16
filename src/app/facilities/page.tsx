"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { useLanguage } from "@/context/LanguageContext";
import { 
  Wind, ShieldAlert, Sparkles, UtensilsCrossed, 
  MapPin, HelpCircle, Key, Award, FlameKindling, Building 
} from "lucide-react";

export default function Facilities() {
  const { language } = useLanguage();

  const pageTranslations = {
    sub: { en: "Premium Infrastructure", ta: "பிரீமியம் உள்கட்டமைப்பு" },
    title: { en: "Hall Facilities & Specifications", ta: "மண்டப வசதிகள் மற்றும் விவரங்கள்" },
    desc: { en: "Exquisite facilities engineered to support premium weddings and large-scale celebrations seamlessly.", ta: "பிரீமியம் திருமணங்கள் மற்றும் பெரிய அளவிலான கொண்டாட்டங்களை தடையின்றி ஆதரிக்க வடிவமைக்கப்பட்ட உன்னத வசதிகள்." },
    standard: { en: "Premium Standard", ta: "உயர்தர தரம்" },
    accessTitle: { en: "Wheelchair Accessibility & Comfort", ta: "சக்கர நாற்காலி அணுகல் மற்றும் சௌகரியம்" },
    accessDesc: { en: "We are committed to absolute inclusivity. Our wedding venue layout supports wheelchair entry ramps, ground level dining access, wide corridors, and friendly staff support for elderly guests.", ta: "அனைவரையும் உள்ளடக்கிய சேவையில் நாங்கள் உறுதியாக உள்ளோம். எங்கள் திருமண மண்டப தளவமைப்பு சக்கர நாற்காலி நுழைவு சரிவுப் பாதைகள், தரை மட்ட உணவக அணுகல், அகலமான நடைபாதைகள் மற்றும் முதியவர்களுக்கான நட்பு ஊழியர்களின் ஆதரவை வழங்குகிறது." }
  };

  const facilityItems = [
    {
      title: "Centrally Air-Conditioned Hall",
      titleTa: "மையப்படுத்தப்பட்ட ஏசி அரங்கம்",
      desc: "Full HVAC central A/C system inside the main wedding hall ensuring absolute temperature comfort for all guests during hot summer months.",
      descTa: "முழுமையான மைய ஏசி வசதியுடன் கூடிய திருமண அரங்கம், கோடைகாலத்திலும் விருந்தினர்களுக்கு இதமான குளிர்ச்சியை வழங்குகிறது.",
      icon: <Wind className="w-6 h-6 text-gold" />,
    },
    {
      title: "Complimentary Deluxe AC Rooms",
      titleTa: "இலவச டீலக்ஸ் ஏசி அறைகள்",
      desc: "2 fully furnished, spacious air-conditioned dressing rooms for the bride and groom, equipped with vanity mirrors, hangers, and attached washrooms.",
      descTa: "மணமக்கள் அலங்காரத்திற்குத் தேவையான பெரிய கண்ணாடி, ஆடைகள் வைக்கும் அலமாரி மற்றும் கழிவறைகளைக் கொண்ட 2 குளிரூட்டப்பட்ட சொகுசு அறைகள்.",
      icon: <Key className="w-6 h-6 text-gold" />,
    },
    {
      title: "24/7 Generator Power Backup",
      titleTa: "24/7 ஜெனரேட்டர் மின் காப்பு",
      desc: "High-capacity diesel generator that automatically kicks in within seconds of a power cut, ensuring uninterrupted stage lighting and AC.",
      descTa: "மின்சாரம் துண்டிக்கப்பட்ட சில நொடிகளில் தானாக இயங்கும் ஆற்றல் வாய்ந்த ஜெனரேட்டர் வசதி, தடையற்ற ஒளிரும் விளக்குகள் மற்றும் ஏசியை உறுதி செய்கிறது.",
      icon: <FlameKindling className="w-6 h-6 text-gold" />,
    },
    {
      title: "Grand Stage Setup",
      titleTa: "பிரமாண்ட மேடை வடிவமைப்பு",
      desc: "Wide, sturdy stage capable of supporting complex decorative arches, large floral structures, and massive photography lighting arrangements.",
      descTa: "மாபெரும் மலர் அலங்காரங்கள், பிரமாண்ட வளைவுகள் மற்றும் புகைப்பட விளக்கு அமைப்புகளுக்கு ஏற்றவாறு கட்டப்பட்ட அகலமான உறுதியான மேடை.",
      icon: <Sparkles className="w-6 h-6 text-gold" />,
    },
    {
      title: "Separate Dining (250+ capacity)",
      titleTa: "தனி உணவுக்கூடம் (250+ இருக்கைகள்)",
      desc: "A separate ground floor banquet hall structured specifically for traditional South Indian leaf service, providing rapid cleanup and hygiene.",
      descTa: "பாரம்பரிய இலைச் சேவை மற்றும் பஃபே முறையிலான உணவுகளுக்கு ஏற்றவாறு தரைத்தளத்தில் பிரத்யேகமாக அமைக்கப்பட்ட சுகாதாரமான உணவுக் கூடம்.",
      icon: <UtensilsCrossed className="w-6 h-6 text-gold" />,
    },
    {
      title: "CCTV Security Surveillance",
      titleTa: "சிசிடிவி பாதுகாப்பு கண்காணிப்பு",
      desc: "Comprehensive CCTV cameras monitoring parking zones, entrances, lobby foyers, and corridors for guest safety.",
      descTa: "பார்க்கிங் பகுதிகள், நுழைவாயில்கள் மற்றும் நடைபாதைகள் என மண்டப வளாகம் முழுவதும் சிசிடிவி கேமராக்கள் மூலம் 24 மணி நேர பாதுகாப்பு கண்காணிப்பு.",
      icon: <ShieldAlert className="w-6 h-6 text-gold" />,
    },
    {
      title: "Catering-Friendly Kitchen",
      titleTa: "சமையலுக்கு உகந்த சமையலறை",
      desc: "Spacious cooking layout with commercial gas lines, high-pressure burners, large cleaning sinks, and separate storage room.",
      descTa: "வணிக எரிவாயு இணைப்புகள், உயர்தர அடுப்புகள் மற்றும் பாத்திரங்கள் கழுவும் தொட்டிகள் கொண்ட விசாலமான சமையலறை மற்றும் சேமிப்பு அறை.",
      icon: <Building className="w-6 h-6 text-gold" />,
    },
    {
      title: "Ample Secure Parking",
      titleTa: "விசாலமான வாகன நிறுத்துமிடம்",
      desc: "Internal compound parking lot accommodating 150+ cars and buses with wide gates for convenient entry and exit.",
      descTa: "வளாகத்திற்குள் 150+ கார்கள் மற்றும் பல சொகுசு பேருந்துகளை நிறுத்தக்கூடிய பாதுகாப்பான மற்றும் அகலமான பார்க்கிங் ஏரியா.",
      icon: <MapPin className="w-6 h-6 text-gold" />,
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/dining_hall.png')` }} />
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

      {/* Grid of Facilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilityItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-ivory/10 border border-gold/15 hover:border-gold/45 rounded-2xl p-6 shadow-sm hover:shadow-md hover:bg-white transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold-700 flex items-center justify-center mb-5 border border-gold/20">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brown-900 leading-tight">
                    {language === "en" ? item.title : item.titleTa}
                  </h3>
                  <p className="text-xs text-brown-650 leading-relaxed mt-3">
                    {language === "en" ? item.desc : item.descTa}
                  </p>
                </div>
                
                <div className="mt-6 flex items-center text-[10px] text-gold-700 font-bold uppercase tracking-widest border-t border-brown-100/50 pt-3">
                  <Award className="w-3.5 h-3.5 mr-1" /> {language === "en" ? pageTranslations.standard.en : pageTranslations.standard.ta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Accessibility Callout */}
      <section className="py-16 bg-ivory border-t border-gold/15">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-4">
          <HelpCircle className="w-10 h-10 text-gold mx-auto" />
          <h3 className="font-serif text-2xl font-bold text-brown-900">
            {language === "en" ? pageTranslations.accessTitle.en : pageTranslations.accessTitle.ta}
          </h3>
          <p className="text-sm text-brown-650 max-w-xl mx-auto leading-relaxed">
            {language === "en" ? pageTranslations.accessDesc.en : pageTranslations.accessDesc.ta}
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
