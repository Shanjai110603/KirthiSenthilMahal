"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { useLanguage } from "@/context/LanguageContext";
import { ShieldCheck, Award, MapPin, Bus, Train, Landmark, Map, Users, Coffee } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const { language } = useLanguage();

  const aboutTranslations = {
    // Header
    sub: { en: "Heritage & Ambience", ta: "பாரம்பரியம் மற்றும் சூழல்" },
    title: { en: "About Kirthi Senthil Mahal", ta: "கீர்த்தி செந்தில் மஹால் பற்றி" },
    quote: { en: "\"A landmark wedding and event auditorium in Pallapalayam, Udumalaipettai, built to make every celebration legendary.\"", ta: "\"ஒவ்வொரு கொண்டாட்டத்தையும் காவியமாக்க கட்டப்பட்ட பள்ளபாளையம், உடுமலைப்பேட்டையின் ஒரு முக்கிய திருமண மற்றும் நிகழ்வு அரங்கம்.\"" },
    
    // Philosophy
    philSub: { en: "Our Philosophy", ta: "எங்கள் தத்துவம்" },
    philTitle: { en: "Designed for Grand Traditions and Modern Celebrations", ta: "பாரம்பரிய மற்றும் நவீன கொண்டாட்டங்களுக்காக வடிவமைக்கப்பட்டது" },
    philDesc1: { en: "Located strategically near Madathur Pirivu on the primary Dhali Road, Pallapalayam, Udumalaipettai, Kirthi Senthil Mahal has established itself as one of the region's finest premium wedding venues.", ta: "உடுமலைப்பேட்டையின் முக்கிய தளி சாலையில், மடாத்தூர் பிரிவு அருகில் அமைந்துள்ள கீர்த்தி செந்தில் மஹால், இப்பகுதியின் மிகச்சிறந்த பிரீமியம் திருமண மண்டபங்களில் ஒன்றாக விளங்குகிறது." },
    philDesc2: { en: "We combine luxurious architecture, a high-ceiling central auditorium that seats over 1000 guests, and a separate traditional leaf-dining hall accommodating 250+ guests per batch. Built to high-quality standards, the hall supports advanced stage configurations, deluxe guest dressing suites, and automatic power backups.", ta: "1000+ விருந்தினர்கள் அமரக்கூடிய பிரமாண்டமான அரங்கம், 250+ இருக்கைகள் கொண்ட உணவறை ஆகியவற்றைக் கொண்டுள்ளது. மேம்பட்ட மேடை அமைப்புகள், டீலக்ஸ் மணமகள்/மணமகன் அறைகள் மற்றும் தானியங்கி மின்சார ஜெனரேட்டர் வசதிகளுடன் கட்டப்பட்டுள்ளது." },
    
    // Badges
    badge1: { en: "Automatic Generator", ta: "தானியங்கி ஜெனரேட்டர்" },
    badge2: { en: "Custom Decor Support", ta: "அலங்கார ஒருங்கிணைப்பு" },
    badge3: { en: "1000+ Auditorium Seating", ta: "1000+ இருக்கைகள்" },
    badge4: { en: "Catering-Friendly Kitchen", ta: "சமையல் அறை வசதி" },
    
    // Core values
    valSub: { en: "Core Values", ta: "முக்கிய மதிப்புகள்" },
    valTitle: { en: "Why Host Your Celebrations With Us", ta: "ஏன் எங்கள் மண்டபத்தை தேர்வு செய்ய வேண்டும்?" },
    
    valCard1: { en: "Cinematic Ambience", ta: "சினிமாட்டிக் சூழல்" },
    valCard1Desc: { en: "Spacious design, beautiful high ceilings, luxury glass lobby foyer, and custom lighting fixtures make every wedding look breathtaking in photos and videos.", ta: "விசாலமான வடிவமைப்பு, அழகான உயரமான கூரைகள் மற்றும் தனிப்பயன் விளக்குகள் புகைப்படங்களிலும் வீடியோக்களிலும் திருமணத்தை பிரமிக்க வைக்கின்றன." },
    
    valCard2: { en: "Flawless Guest Logistics", ta: "விருந்தினர்களுக்கான போக்குவரத்து" },
    valCard2Desc: { en: "Ample parking area for 150+ cars and buses directly inside the secure gated compound, ensuring no roadside congestion for your esteemed visitors.", ta: "பாதுகாப்பான 150+ வாகன நிறுத்துமிடம், விருந்தினர்களின் கார்கள் மற்றும் பேருந்துகளுக்கு சிறந்த பாதுகாப்பை வழங்குகிறது." },
    
    valCard3: { en: "Comfortable Accommodations", ta: "வசதியான தங்கும் அறைகள்" },
    valCard3Desc: { en: "Equipped with two luxury air-conditioned deluxe bridal and grooming suites with mirror lighting, alongside fully sanitized washrooms.", ta: "விளக்குகள் மற்றும் ஆடம்பர வசதிகள் கொண்ட 2 குளிரூட்டப்பட்ட ஏசி மணமக்கள் அறைகள் மற்றும் தூய்மையான கழிவறைகள் உள்ளன." },

    // Connectivity
    travelSub: { en: "Travel & Connectivity", ta: "போக்குவரத்து வசதிகள்" },
    travelTitle: { en: "Transit Points & Nearby Attractions", ta: "அணுகல் வழிகள் மற்றும் அருகிலுள்ள இடங்கள்" },
    travelDesc: { en: "Our venue on Dhali Road offers convenient connections for guests arriving from Udumalpet town, Pollachi, and tourist centers.", ta: "தளி சாலையில் அமைந்துள்ள எங்கள் மண்டபம் உடுமலைப்பேட்டை டவுன், பொள்ளாச்சி மற்றும் சுற்றுலா மையங்களிலிருந்து வரும் விருந்தினர்களுக்கு எளிதான வழியை வழங்குகிறது." },

    // Map Panel
    mapDemo: { en: "Interactive Landmark Map (Demo)", ta: "ஊடாடும் முக்கிய வரைபடம் (டெமோ)" },
    mapTitle: { en: "Centrally Placed Venue on Dhali Road", ta: "தளி சாலையில் மையமாக அமைந்துள்ள இடம்" },
    mapDesc: { en: "Perfect regional access point linking Pollachi, Udumalaipettai town, and Dharapuram highways. Extremely easy to locate for local bus services.", ta: "பொள்ளாச்சி, உடுமலைப்பேட்டை டவுன் மற்றும் தாராபுரம் நெடுஞ்சாலைகளை இணைக்கும் சிறந்த இடம். உள்ளூர் பேருந்து சேவைகளுக்கு எளிதாகக் கண்டறியக்கூடியது." },
    mapLoc: { en: "Kirthi Senthil Mahal Location:", ta: "கீர்த்தி செந்தில் மஹால் அமைவிடம்:" },
    mapBtn: { en: "Open Google Maps", ta: "கூகிள் மேப்ஸ் திறக்கவும்" }
  };

  const attractions = [
    {
      name: "Udumalpet Bus Stand",
      nameTa: "உடுமலைப்பேட்டை பேருந்து நிலையம்",
      dist: "2.2 km (5 mins)",
      icon: <Bus className="w-5 h-5 text-gold" />,
      desc: "Excellent regional connectivity with frequent local and express buses.",
      descTa: "அடிக்கடி உள்ளூர் மற்றும் விரைவு பேருந்து வசதிகளுடன் கூடிய சிறந்த பிராந்திய இணைப்பு.",
    },
    {
      name: "Udumalpet Railway Station",
      nameTa: "உடுமலைப்பேட்டை இரயில் நிலையம்",
      dist: "2.8 km (7 mins)",
      icon: <Train className="w-5 h-5 text-gold" />,
      desc: "Convenient rail connections for guests traveling from Coimbatore and Pollachi.",
      descTa: "கோயம்புத்தூர் மற்றும் பொள்ளாச்சியிலிருந்து வரும் விருந்தினர்களுக்கான எளிய இரயில் போக்குவரத்து வசதி.",
    },
    {
      name: "Amanalingeswarar Temple (Thirumoorthy Hills)",
      nameTa: "திருமூர்த்தி மலை அமணலிங்கேஸ்வரர் கோவில்",
      dist: "21 km (30 mins)",
      icon: <Landmark className="w-5 h-5 text-gold" />,
      desc: "Beautiful historic temple nestled below the Western Ghats; great sight for guests.",
      descTa: "மேற்குத் தொடர்ச்சி மலையின் கீழ் அமைந்துள்ள வரலாற்றுச் சிறப்புமிக்க ஆன்மீகத் தலம்.",
    },
    {
      name: "Pollachi Town Junction",
      nameTa: "பொள்ளாச்சி சந்திப்பு",
      dist: "29 km (40 mins)",
      icon: <MapPin className="w-5 h-5 text-gold" />,
      desc: "Major transit point connecting guests from Kerala and central Tamil Nadu.",
      descTa: "கேரளா மற்றும் மத்திய தமிழ்நாட்டிலிருந்து வரும் விருந்தினர்களை இணைக்கும் முக்கிய வழித்தடம்.",
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Page Header banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/exterior_view.png')` }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs text-gold uppercase tracking-widest font-bold">
            {language === "en" ? aboutTranslations.sub.en : aboutTranslations.sub.ta}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide mt-2">
            {language === "en" ? aboutTranslations.title.en : aboutTranslations.title.ta}
          </h1>
          <p className="text-sm text-brown-100 mt-4 max-w-xl mx-auto italic font-serif-luxury">
            {language === "en" ? aboutTranslations.quote.en : aboutTranslations.quote.ta}
          </p>
        </div>
      </section>

      {/* Main Narrative & Split Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Column 1: Image Grid */}
            <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border-2 border-gold/20 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/exterior_view.png"
                alt="Kirthi Senthil Mahal"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-brown-900/90 text-gold px-4 py-2 rounded-lg text-xs font-bold border border-gold/30">
                ⭐ Rated 4.6 based on 189 Google Reviews
              </div>
            </div>

            {/* Column 2: Storytelling */}
            <div className="flex flex-col space-y-6">
              <span className="text-xs text-gold-700 uppercase tracking-widest font-bold">
                {language === "en" ? aboutTranslations.philSub.en : aboutTranslations.philSub.ta}
              </span>
              <h2 className="font-serif text-3xl font-bold text-brown-900 leading-tight">
                {language === "en" ? aboutTranslations.philTitle.en : aboutTranslations.philTitle.ta}
              </h2>
              
              <p className="text-sm text-brown-650 leading-relaxed">
                {language === "en" ? aboutTranslations.philDesc1.en : aboutTranslations.philDesc1.ta}
              </p>

              <p className="text-sm text-brown-650 leading-relaxed">
                {language === "en" ? aboutTranslations.philDesc2.en : aboutTranslations.philDesc2.ta}
              </p>

              {/* Highlight Badges */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brown-100">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span className="text-xs font-bold text-brown-900">
                    {language === "en" ? aboutTranslations.badge1.en : aboutTranslations.badge1.ta}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-gold-700" />
                  <span className="text-xs font-bold text-brown-900">
                    {language === "en" ? aboutTranslations.badge2.en : aboutTranslations.badge2.ta}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-gold-700" />
                  <span className="text-xs font-bold text-brown-900">
                    {language === "en" ? aboutTranslations.badge3.en : aboutTranslations.badge3.ta}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Coffee className="w-5 h-5 text-emerald-600" />
                  <span className="text-xs font-bold text-brown-900">
                    {language === "en" ? aboutTranslations.badge4.en : aboutTranslations.badge4.ta}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Cards */}
      <section className="py-20 bg-ivory border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-700 uppercase tracking-widest">
              {language === "en" ? aboutTranslations.valSub.en : aboutTranslations.valSub.ta}
            </span>
            <h2 className="font-serif text-3xl font-bold text-brown-900 mt-2">
              {language === "en" ? aboutTranslations.valTitle.en : aboutTranslations.valTitle.ta}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: aboutTranslations.valCard1.en,
                titleTa: aboutTranslations.valCard1.ta,
                desc: aboutTranslations.valCard1Desc.en,
                descTa: aboutTranslations.valCard1Desc.ta,
              },
              {
                title: aboutTranslations.valCard2.en,
                titleTa: aboutTranslations.valCard2.ta,
                desc: aboutTranslations.valCard2Desc.en,
                descTa: aboutTranslations.valCard2Desc.ta,
              },
              {
                title: aboutTranslations.valCard3.en,
                titleTa: aboutTranslations.valCard3.ta,
                desc: aboutTranslations.valCard3Desc.en,
                descTa: aboutTranslations.valCard3Desc.ta,
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white border border-gold/15 rounded-2xl p-8 shadow-md hover:shadow-lg transition-all"
              >
                <div className="text-gold font-serif text-3xl font-bold mb-4">0{idx + 1}</div>
                <h4 className="font-serif text-xl font-bold text-brown-900 mb-3">
                  {language === "en" ? value.title : value.titleTa}
                </h4>
                <p className="text-xs text-brown-650 leading-relaxed">
                  {language === "en" ? value.desc : value.descTa}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Attractions & Locations section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-700 uppercase tracking-widest flex items-center justify-center">
              <Map className="w-4 h-4 mr-1 text-gold" /> {language === "en" ? aboutTranslations.travelSub.en : aboutTranslations.travelSub.ta}
            </span>
            <h2 className="font-serif text-3xl font-bold text-brown-900 mt-2">
              {language === "en" ? aboutTranslations.travelTitle.en : aboutTranslations.travelTitle.ta}
            </h2>
            <p className="text-xs text-brown-500 mt-2">
              {language === "en" ? aboutTranslations.travelDesc.en : aboutTranslations.travelDesc.ta}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column: List of Attractions */}
            <div className="space-y-6">
              {attractions.map((attract, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 border border-brown-100 rounded-xl bg-ivory/20 hover:bg-white hover:border-gold/30 hover:shadow-sm transition-all"
                >
                  <div className="p-3 bg-brown-900 text-gold rounded-xl border border-gold/25">
                    {attract.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center flex-wrap gap-2">
                      <h4 className="font-serif font-bold text-base text-brown-900">
                        {language === "en" ? attract.name : attract.nameTa}
                      </h4>
                      <span className="text-[10px] font-bold bg-gold/15 text-gold-700 px-2 py-0.5 rounded font-mono">
                        {attract.dist}
                      </span>
                    </div>
                    <p className="text-xs text-brown-600 mt-2 leading-relaxed">
                      {language === "en" ? attract.desc : attract.descTa}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Mini Map visualizer */}
            <div className="border-2 border-gold/25 rounded-2xl overflow-hidden shadow-xl aspect-square md:aspect-video lg:aspect-square bg-brown-900 flex flex-col justify-between p-6 text-white relative">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-25" 
                style={{ backgroundImage: `url('/images/drone_view.png')` }} 
              />
              
              <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold bg-white/10 px-3 py-1 rounded-full border border-white/20">
                  {language === "en" ? aboutTranslations.mapDemo.en : aboutTranslations.mapDemo.ta}
                </span>
                <h4 className="font-serif text-xl font-bold mt-4 leading-snug">
                  {language === "en" ? aboutTranslations.mapTitle.en : aboutTranslations.mapTitle.ta}
                </h4>
                <p className="text-xs text-brown-200 mt-2 max-w-md">
                  {language === "en" ? aboutTranslations.mapDesc.en : aboutTranslations.mapDesc.ta}
                </p>
              </div>

              {/* Embedded static map coordinates representation */}
              <div className="relative z-10 bg-white/15 backdrop-blur-md border border-white/25 rounded-xl p-4 text-xs">
                <p className="font-bold text-white flex items-center">
                  <MapPin className="w-4 h-4 text-gold mr-1" />
                  {language === "en" ? aboutTranslations.mapLoc.en : aboutTranslations.mapLoc.ta}
                </p>
                <p className="text-brown-100 mt-1">
                  Near Madathur Pirivu, Dhali Road, Pallapalayam, Udumalaipettai, Tamil Nadu – 642112
                </p>
                <a
                  href="https://www.google.com/maps?q=Kirthi+Senthil+Mahal+Udumalpet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block px-4 py-2 bg-gold hover:bg-gold-hover text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow transition-colors"
                >
                  {language === "en" ? aboutTranslations.mapBtn.en : aboutTranslations.mapBtn.ta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
