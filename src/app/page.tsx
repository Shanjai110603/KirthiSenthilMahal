"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { WalkthroughTimeline } from "@/components/ui/WalkthroughTimeline";
import { ReviewCarousel } from "@/components/ui/ReviewCarousel";
import { AIWeddingAssistant } from "@/components/tools/AIWeddingAssistant";
import { BudgetCalculator } from "@/components/tools/BudgetCalculator";
import { CapacityEstimator } from "@/components/tools/CapacityEstimator";
import { EventChecklist } from "@/components/tools/EventChecklist";
import { 
  Star, Calendar, Users, Heart, Sparkles, Compass, 
  MapPin, CheckCircle, ArrowRight, Video, ShieldCheck 
} from "lucide-react";
import { motion } from "framer-motion";

const homeTranslations = {
  videoSub: { en: "Cinematic Experience", ta: "சினிமாட்டிக் அனுபவம்" },
  videoTitle: { en: "A Visual Tour of Our Luxury Marriage Hall", ta: "எங்கள் திருமண மண்டபத்தின் காட்சிப் பயணம்" },
  videoDesc: { en: "Take a virtual tour of Kirthi Senthil Mahal. See the grand scale of the auditorium, the gorgeous glass details of the welcome foyer, the premium seating layout, and the beautiful night lighting of the exterior gardens.", ta: "கீர்த்தி செந்தில் மஹாலின் மெய்நிகர் காட்சிப் பயணத்தை மேற்கொள்ளுங்கள். மண்டபத்தின் பிரமாண்டம், வரவேற்பு லோபியின் கண்ணாடி வேலைப்பாடுகள் மற்றும் நள்ளிரவு விளக்கு ஒளிர்வை நேரலையாகப் பாருங்கள்." },
  videoLoc: { en: "Located near Madathur Pirivu, Dhali Road, Pallapalayam, Udumalaipettai. Easy approach highways from Pollachi and Dharapuram.", ta: "மடாத்தூர் பிரிவு அருகில், தளி ரோடு, பள்ளபாளையம், உடுமலைப்பேட்டையில் அமைந்துள்ளது. பொள்ளாச்சி மற்றும் தாராபுரம் நெடுஞ்சாலைகளில் இருந்து எளிதில் அணுகலாம்." },
  
  beforeSub: { en: "Interactive Comparison", ta: "அலங்கார ஒப்பீடு" },
  beforeTitle: { en: "Transforming Space Into Luxury", ta: "இடத்தை ஆடம்பரமாக மாற்றுதல்" },
  beforeDesc: { en: "Drag the center bar horizontally to compare our bare stage structure with a decorated wedding setup.", ta: "எங்கள் வெற்று மேடை அமைப்பை முழுமையாக அலங்கரிக்கப்பட்ட திருமண மேடையுடன் ஒப்பிட நடுவில் உள்ள பட்டியை இழுக்கவும்." },
  
  walkSub: { en: "Venue Flow", ta: "மண்டபத்தின் பாதை" },
  walkTitle: { en: "Spatial Walkthrough Experience", ta: "இடஞ்சார்ந்த நடைபயண அனுபவம்" },
  walkDesc: { en: "Take a structured walking journey from the gates through the reception lobby, main stage, dining area, and parking.", ta: "நுழைவு வாயிலில் தொடங்கி வரவேற்பறை, பிரதான மேடை, உணவறை மற்றும் வாகன நிறுத்துமிடம் வரை ஒழுங்கமைக்கப்பட்ட நடைபயணத்தை மேற்கொள்ளுங்கள்." },
  
  planSub: { en: "Interactive Planning Suite", ta: "ஊடாடும் திட்டமிடல் கருவிகள்" },
  planTitle: { en: "Bespoke Event Planning Tools", ta: "பிரத்தியேக நிகழ்வு திட்டமிடல் கருவிகள்" },
  planDesc: { en: "Use our interactive calculators, capacity indicators, and simulated AI planner assistant to organize your wedding.", ta: "உங்கள் திருமணத்தை ஒழுங்கமைக்க எங்கள் ஊடாடும் கால்குலேட்டர்கள், இருக்கை மதிப்பீட்டாளர்கள் மற்றும் AI திட்டமிடல் உதவியாளரைப் பயன்படுத்தவும்." },
  
  ctaSub: { en: "Start Planning Today", ta: "இன்றே திட்டமிடத் தொடங்குங்கள்" },
  ctaTitle: { en: "Reserve Kirthi Senthil Mahal for Your Landmark Event", ta: "உங்கள் முக்கிய நிகழ்விற்கு கீர்த்தி செந்தில் மஹாலை முன்பதிவு செய்யுங்கள்" },
  ctaDesc: { en: "Muhurtham slots during peak seasons book fast. Check availability and begin planning your luxury ceremony today.", ta: "முகூர்த்த தேதிகள் மிக வேகமாக முன்பதிவு செய்யப்படுகின்றன. கிடைக்கும் தேதிகளை சரிபார்த்து, உங்கள் ஆடம்பர விழாவை இன்றே திட்டமிடத் தொடங்குங்கள்." },
  ctaBtn: { en: "Enter Booking Sheet", ta: "பதிவுப் பக்கத்திற்குச் செல்" },
  ctaCall: { en: "Call manager: +91 90929 63939", ta: "மேலாளர் தொடர்பு: +91 90929 63939" },

  toolTab1: { en: "AI Wedding Assistant", ta: "AI திருமண உதவியாளர்" },
  toolTab1Desc: { en: "Simulated Chat Planner", ta: "அரட்டை திட்டமிடல்" },
  toolTab2: { en: "Budget Allocator", ta: "பட்ஜெட் மதிப்பீட்டாளர்" },
  toolTab2Desc: { en: "Estimator Tool", ta: "மதிப்பீட்டு கருவி" },
  toolTab3: { en: "Capacity Estimator", ta: "இருக்கை அளவீடு" },
  toolTab3Desc: { en: "Layout Advisor", ta: "தளவமைப்பு கருவி" },
  toolTab4: { en: "Planning Checklist", ta: "திட்டமிடல் பட்டியல்" },
  toolTab4Desc: { en: "Task Organizer", ta: "பணிகள் அமைப்பாளர்" },
};

export default function Home() {
  const { language, t } = useLanguage();
  const [activeTool, setActiveTool] = useState<"ai" | "budget" | "capacity" | "checklist">("ai");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingGuests, setBookingGuests] = useState("500");
  const [bookingEvent, setBookingEvent] = useState("wedding");
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleBookingCheck = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/booking?date=${bookingDate}&guests=${bookingGuests}&event=${bookingEvent}`;
  };

  const statCards = [
    { title: "500+", desc: "Events Hosted", descTa: "நடத்தப்பட்ட நிகழ்வுகள்", icon: <Heart className="w-5 h-5" /> },
    { title: "1000+", desc: "Auditorium Seats", descTa: "அரங்க இருக்கைகள்", icon: <Users className="w-5 h-5" /> },
    { title: "250+", desc: "Dining Capacity", descTa: "உணவறை இருக்கைகள்", icon: <CheckCircle className="w-5 h-5" /> },
    { title: "150+", desc: "Secure Car Parking", descTa: "வாகன நிறுத்துமிடம்", icon: <Compass className="w-5 h-5" /> },
  ];

  const floatingCards = [
    { title: "Premium Wedding Hall", titleTa: "பிரீமியம் திருமண மண்டபம்", desc: "A/C Hall with 1000+ capacity", descTa: "1000+ இருக்கைகள் கொண்ட ஏசி அரங்கம்" },
    { title: "Grand Dining Hall", titleTa: "அதிநவீன உணவுக் கூடம்", desc: "Leaf service dining for 250+", descTa: "250+ இருக்கைகள் கொண்ட உணவறை" },
    { title: "Spacious Parking", titleTa: "பரந்த பார்க்கிங் வசதி", desc: "Inner compound spots for 150+ cars", descTa: "150+ வாகனங்களை நிறுத்தக்கூடிய இடம்" },
    { title: "Prime Location", titleTa: "முக்கிய தார்ச்சாலை இடம்", desc: "Located on main Dhali Road", descTa: "பிரதான தளி சாலையில் அமைந்துள்ளது" },
  ];

  return (
    <>
      <Navbar />
      
      {/* 1. Cinematic Fullscreen Hero Banner */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center animate-ken-burns"
          style={{ backgroundImage: `url('/images/exterior_view.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-900 via-brown-900/60 to-brown-900/30" />

        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-gold/10 filter blur-3xl animate-bokeh-slow pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-gold/5 filter blur-3xl animate-bokeh-fast pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-20">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-md">
              <div className="flex text-gold">
                {"★".repeat(5)}
              </div>
              <span className="text-xs text-white font-bold tracking-wider uppercase">
                {t("badgeReviews")}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              {language === "en" ? "Celebrate Your" : "உங்கள் மிக"}{" "}
              <span className="text-gold font-serif italic font-normal">{language === "en" ? "Most Beautiful" : "அழகான"}</span>{" "}
              {language === "en" ? "Moments" : "தருணங்களை கொண்டாடுங்கள்"}
            </h1>
            
            <p className="text-base sm:text-lg text-brown-100/90 max-w-xl font-medium leading-relaxed">
              {t("heroDesc")}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link href="/booking" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-3 bg-gold hover:bg-gold-hover text-white font-bold rounded-full shadow-lg border border-gold-600 transition-all uppercase text-xs tracking-widest cursor-pointer">
                  {t("btnBookVisit")}
                </button>
              </Link>
              <Link href="/gallery" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-3 bg-white/15 hover:bg-white/25 text-white font-bold rounded-full shadow-lg border border-white/20 transition-all uppercase text-xs tracking-widest cursor-pointer">
                  {t("btnExploreGallery")}
                </button>
              </Link>
            </div>
          </div>

          {/* Hero Right: Interactive Booking Widget */}
          <div className="lg:col-span-5 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glassmorphism-dark rounded-3xl p-6 border border-gold/30 shadow-2xl text-white w-full max-w-md mx-auto"
            >
              <h2 className="font-serif text-2xl font-bold text-white mb-1 tracking-wide flex items-center">
                <Sparkles className="w-5 h-5 text-gold mr-2" />
                {t("checkAvailability")}
              </h2>
              <p className="text-xs text-gold-300 mb-6 uppercase tracking-wider font-semibold">
                {language === "en" ? "Reserve your date for 2026" : "2026 தேதிகளை முன்பதிவு செய்க"}
              </p>

              <form onSubmit={handleBookingCheck} className="space-y-4 text-xs font-semibold">
                <div className="flex flex-col space-y-1">
                  <label className="text-white/80 uppercase tracking-widest text-[9px]">{t("eventType")}</label>
                  <select 
                    value={bookingEvent}
                    onChange={(e) => setBookingEvent(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-gold"
                  >
                    <option value="wedding" className="bg-brown-900 text-white">Wedding Celebration</option>
                    <option value="reception" className="bg-brown-900 text-white">Wedding Reception</option>
                    <option value="engagement" className="bg-brown-900 text-white">Engagement Ceremony</option>
                    <option value="corporate" className="bg-brown-900 text-white">Corporate Conference / Seminar</option>
                    <option value="family" className="bg-brown-900 text-white">Family Gathering / Party</option>
                  </select>
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="text-white/80 uppercase tracking-widest text-[9px]">{t("eventDate")}</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="text-white/80 uppercase tracking-widest text-[9px]">{t("guestsCount")}</label>
                  <select
                    value={bookingGuests}
                    onChange={(e) => setBookingGuests(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-gold"
                  >
                    <option value="300">Up to 300 Guests</option>
                    <option value="600">300 to 600 Guests</option>
                    <option value="1000">600 to 1000 Guests</option>
                    <option value="1200">1000+ Guests</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gold hover:bg-gold-hover border border-gold-600 text-white font-bold rounded-lg text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md mt-2 flex items-center justify-center space-x-1.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t("checkAvailability")}</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Floating Glass Characteristic Cards at bottom */}
        <div className="absolute bottom-6 left-0 right-0 hidden lg:block z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-4 gap-4">
              {floatingCards.map((card, idx) => (
                <div key={idx} className="glassmorphism p-4 rounded-xl border border-white/30 shadow-md">
                  <h4 className="font-serif font-bold text-sm text-brown-900">
                    {language === "en" ? card.title : card.titleTa}
                  </h4>
                  <p className="text-[10px] text-brown-650 mt-1 font-semibold">
                    {language === "en" ? card.desc : card.descTa}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50 text-[10px] uppercase tracking-widest pointer-events-none hidden sm:flex">
          <span>{language === "en" ? "Scroll to Explore" : "கீழே நகர்த்தி ஆராய்க"}</span>
          <div className="w-1 h-3 border border-white/30 rounded-full mt-1 flex justify-center pt-0.5">
            <div className="w-0.5 h-1 bg-white rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* 2. Interactive Venue Statistics & Achievements */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-gold/15 rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-shadow relative overflow-hidden group"
              >
                <div className="absolute -right-4 -bottom-4 w-12 h-12 rounded-full bg-gold/5 group-hover:scale-150 transition-transform duration-500" />
                <div className="mx-auto w-10 h-10 rounded-full bg-gold/10 text-gold-700 flex items-center justify-center mb-4 border border-gold/20">
                  {card.icon}
                </div>
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-brown-900">{card.title}</h3>
                <p className="text-xs font-bold text-gold-700 tracking-wider uppercase mt-2">
                  {language === "en" ? card.desc : card.descTa}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Luxury Video Showcase Component */}
      <section className="py-20 bg-white border-y border-gold/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side text */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <span className="text-xs font-bold text-gold-700 uppercase tracking-widest">
                {language === "en" ? homeTranslations.videoSub.en : homeTranslations.videoSub.ta}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-brown-900">
                {language === "en" ? homeTranslations.videoTitle.en : homeTranslations.videoTitle.ta}
              </h2>
              <p className="text-sm text-brown-600 leading-relaxed">
                {language === "en" ? homeTranslations.videoDesc.en : homeTranslations.videoDesc.ta}
              </p>
              <div className="border-l-2 border-gold/30 pl-4 py-1 italic text-xs text-brown-500">
                {language === "en" ? homeTranslations.videoLoc.en : homeTranslations.videoLoc.ta}
              </div>
            </div>

            {/* Right side player placeholder */}
            <div className="lg:col-span-7">
              <div className="relative group rounded-3xl overflow-hidden border-2 border-gold/30 shadow-2xl aspect-video bg-brown-950">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('/images/exterior_view.png')` }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />

                <button 
                  onClick={() => setIsVideoModalOpen(true)}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full glassmorphism border border-white/50 flex items-center justify-center text-gold cursor-pointer group shadow-2xl hover:scale-110 transition-transform duration-300"
                >
                  <Video className="w-7 h-7 fill-current animate-pulse text-gold" />
                </button>

                <div className="absolute bottom-4 left-6 text-white text-xs font-semibold uppercase tracking-widest flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-2 animate-ping" />
                  {language === "en" ? "Watch Video Highlight" : "காட்சித் தொகுப்பைக் காண்க"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal Overlay */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4">
          <button 
            onClick={() => setIsVideoModalOpen(false)}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2 text-xs font-bold uppercase tracking-widest cursor-pointer"
          >
            {language === "en" ? "Close ✕" : "மூடுக ✕"}
          </button>
          <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Venue Tour"
              className="w-full h-full border-none"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* 4. Interactive Before & After Decor Slider */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-gold-700 uppercase tracking-widest">
              {language === "en" ? homeTranslations.beforeSub.en : homeTranslations.beforeSub.ta}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-brown-900 mt-2">
              {language === "en" ? homeTranslations.beforeTitle.en : homeTranslations.beforeTitle.ta}
            </h2>
            <p className="text-xs text-brown-500 mt-2">
              {language === "en" ? homeTranslations.beforeDesc.en : homeTranslations.beforeDesc.ta}
            </p>
          </div>

          <BeforeAfterSlider />
        </div>
      </section>

      {/* 5. Physical Walkthrough Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-700 uppercase tracking-widest">
              {language === "en" ? homeTranslations.walkSub.en : homeTranslations.walkSub.ta}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-brown-900 mt-2">
              {language === "en" ? homeTranslations.walkTitle.en : homeTranslations.walkTitle.ta}
            </h2>
            <p className="text-xs text-brown-500 mt-2">
              {language === "en" ? homeTranslations.walkDesc.en : homeTranslations.walkDesc.ta}
            </p>
          </div>

          <WalkthroughTimeline />
        </div>
      </section>

      {/* 6. Dynamic Event Planner Tools (Tabbed Widgets) */}
      <section className="py-20 bg-ivory border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-gold-700 uppercase tracking-widest">
              {language === "en" ? homeTranslations.planSub.en : homeTranslations.planSub.ta}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-brown-900 mt-2">
              {language === "en" ? homeTranslations.planTitle.en : homeTranslations.planTitle.ta}
            </h2>
            <p className="text-xs text-brown-500 mt-2">
              {language === "en" ? homeTranslations.planDesc.en : homeTranslations.planDesc.ta}
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {[
              { id: "ai", label: language === "en" ? homeTranslations.toolTab1.en : homeTranslations.toolTab1.ta, desc: language === "en" ? homeTranslations.toolTab1Desc.en : homeTranslations.toolTab1Desc.ta },
              { id: "budget", label: language === "en" ? homeTranslations.toolTab2.en : homeTranslations.toolTab2.ta, desc: language === "en" ? homeTranslations.toolTab2Desc.en : homeTranslations.toolTab2Desc.ta },
              { id: "capacity", label: language === "en" ? homeTranslations.toolTab3.en : homeTranslations.toolTab3.ta, desc: language === "en" ? homeTranslations.toolTab3Desc.en : homeTranslations.toolTab3Desc.ta },
              { id: "checklist", label: language === "en" ? homeTranslations.toolTab4.en : homeTranslations.toolTab4.ta, desc: language === "en" ? homeTranslations.toolTab4Desc.en : homeTranslations.toolTab4Desc.ta },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTool(tab.id as any)}
                className={`px-6 py-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  activeTool === tab.id
                    ? "bg-brown-900 text-white border-brown-900 shadow-md scale-105"
                    : "bg-white border-brown-200 text-brown-850 hover:bg-gold-50"
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider">{tab.label}</div>
                <div className="text-[9px] text-gold mt-0.5 tracking-wide font-semibold">{tab.desc}</div>
              </button>
            ))}
          </div>

          {/* Tool Container */}
          <div className="w-full">
            {activeTool === "ai" && <AIWeddingAssistant />}
            {activeTool === "budget" && <BudgetCalculator />}
            {activeTool === "capacity" && <CapacityEstimator />}
            {activeTool === "checklist" && <EventChecklist />}
          </div>
        </div>
      </section>

      {/* 7. Google Testimonial Showcase */}
      <section className="py-20 bg-white border-y border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ReviewCarousel />
        </div>
      </section>

      {/* 8. Call to Action Banner */}
      <section className="py-16 bg-brown-900 text-white border-t-2 border-gold relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-gold/5 filter blur-3xl pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 text-center flex flex-col items-center space-y-6 relative z-10">
          <span className="text-xs text-gold uppercase tracking-widest font-bold">
            {language === "en" ? homeTranslations.ctaSub.en : homeTranslations.ctaSub.ta}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide leading-tight">
            {language === "en" ? homeTranslations.ctaTitle.en : homeTranslations.ctaTitle.ta}
          </h2>
          <p className="text-sm text-brown-200 max-w-xl leading-relaxed">
            {language === "en" ? homeTranslations.ctaDesc.en : homeTranslations.ctaDesc.ta}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full pt-4">
            <Link href="/booking" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3 bg-gold hover:bg-gold-hover text-white font-bold rounded-full shadow-lg border border-gold-600 transition-colors uppercase text-xs tracking-widest cursor-pointer">
                {language === "en" ? homeTranslations.ctaBtn.en : homeTranslations.ctaBtn.ta}
              </button>
            </Link>
            <a href="tel:+919092963939" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3 border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold rounded-full transition-colors uppercase text-xs tracking-widest cursor-pointer flex items-center justify-center space-x-1.5">
                <span>{language === "en" ? homeTranslations.ctaCall.en : homeTranslations.ctaCall.ta}</span>
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
