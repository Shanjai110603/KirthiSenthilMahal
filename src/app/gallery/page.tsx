"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { Lightbox } from "@/components/ui/Lightbox";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Image as ImageIcon, Sparkles } from "lucide-react";

export default function Gallery() {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const pageTranslations = {
    sub: { en: "Visual Splendor", ta: "காட்சிப் பொலிவு" },
    title: { en: "Our Venue Gallery", ta: "எங்கள் புகைப்பட தொகுப்பு" },
    desc: { en: "Browse through photographs of Kirthi Senthil Mahal to envision your celebration layout.", ta: "உங்கள் கொண்டாட்டங்களின் அமைப்பை கற்பனை செய்து பார்க்க கீர்த்தி செந்தில் மஹாலின் புகைப்படங்களை உலாவவும்." },
    empty: { en: "No photos available in this category yet.", ta: "இந்த பிரிவில் இன்னும் புகைப்படங்கள் இல்லை." },
    expand: { en: "Click to expand", ta: "பெரிதாக்க சொடுக்கவும்" }
  };

  const filters = [
    { id: "all", label: language === "en" ? "All Photos" : "அனைத்து படங்கள்" },
    { id: "exterior", label: language === "en" ? "Exterior" : "வெளிப்புறம்" },
    { id: "wedding", label: language === "en" ? "Wedding Stage" : "திருமண மேடை" },
    { id: "reception", label: language === "en" ? "Reception" : "வரவேற்பு" },
    { id: "dining", label: language === "en" ? "Dining Hall" : "உணவுக் கூடம்" },
    { id: "rooms", label: language === "en" ? "Bridal Suite" : "மணமகள் அறை" },
    { id: "decoration", label: language === "en" ? "Decorations" : "அலங்காரங்கள்" },
    { id: "drone", label: language === "en" ? "Drone View" : "ட்ரோன் காட்சி" },
  ];

  const galleryImages = [
    { src: "/images/exterior_view.png", alt: "Grand Gated Entryway at Dusk", altTa: "மாலை வேளையில் ஒளிரும் முகப்பு நுழைவாயில்", category: "exterior" },
    { src: "/images/wedding_stage.png", alt: "Luxury Floral Backdrop Stage Set", altTa: "மாபெரும் மலர் அலங்கார மேடை வடிவமைப்பு", category: "wedding" },
    { src: "/images/dining_hall.png", alt: "Traditional Leaf Dining Banquet Layout", altTa: "பாரம்பரிய இலைச் சேவை உணவருந்தும் கூடம்", category: "dining" },
    { src: "/images/bridal_suite.png", alt: "Comfortable Air Conditioned Makeup Suite", altTa: "குளிரூட்டப்பட்ட மணமக்கள் அலங்கார அறை", category: "rooms" },
    { src: "/images/reception_setup.png", alt: "Chic Evening Reception Garland Canopy", altTa: "மாலை நேர வரவேற்பு மாலை விளக்கு பந்தல்", category: "reception" },
    { src: "/images/drone_view.png", alt: "Aerial Panorama of the Venue and Grove", altTa: "மண்டபம் மற்றும் தென்னந்தோப்பு வான்வழி காட்சி", category: "drone" },
    { src: "/images/wedding_stage.png", alt: "Premium Gold Seating Lighting Setup", altTa: "பிரீமியம் தங்க இருக்கை விளக்கு அமைப்பு", category: "decoration" },
    { src: "/images/exterior_view.png", alt: "Front Facade Architectural Lighting View", altTa: "மண்டப முகப்பின் கலைநயமிக்க வண்ண விளக்குகள்", category: "drone" },
  ];

  const filteredImages = activeFilter === "all"
    ? galleryImages
    : galleryImages.filter(img => img.category === activeFilter);

  const openLightbox = (index: number) => {
    const originalImage = filteredImages[index];
    const originalIndex = galleryImages.findIndex(img => img.src === originalImage.src && img.alt === originalImage.alt);
    setLightboxIndex(originalIndex);
    setLightboxOpen(true);
  };

  const lightboxImagesForSlider = galleryImages.map(img => ({
    src: img.src,
    alt: language === "en" ? img.alt : img.altTa,
    category: img.category
  }));

  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/wedding_stage.png')` }} />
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

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2.5 rounded-full border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === filter.id
                    ? "bg-gold text-white border-gold shadow-md"
                    : "bg-white border-brown-200 text-brown-700 hover:bg-gold-50"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Masonry Image Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={`${image.src}-${image.alt}-${index}`}
                  onClick={() => openLightbox(index)}
                  className="relative group aspect-square bg-brown-900 rounded-2xl overflow-hidden border border-gold/15 shadow-md hover:shadow-xl cursor-zoom-in"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.src}
                    alt={language === "en" ? image.alt : image.altTa}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Hover Information overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                    <span className="text-[10px] font-bold text-gold uppercase tracking-widest flex items-center mb-1">
                      <Sparkles className="w-3 h-3 mr-1" />
                      {image.category}
                    </span>
                    <p className="font-serif text-sm font-bold truncate">
                      {language === "en" ? image.alt : image.altTa}
                    </p>
                    <p className="text-[10px] text-white/60 mt-1">
                      {language === "en" ? pageTranslations.expand.en : pageTranslations.expand.ta}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <ImageIcon className="w-12 h-12 text-brown-300 mx-auto mb-4" />
              <p className="text-sm font-semibold text-brown-600">
                {language === "en" ? pageTranslations.empty.en : pageTranslations.empty.ta}
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Lightbox Slider overlay */}
      <Lightbox
        isOpen={lightboxOpen}
        images={lightboxImagesForSlider}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />

      <Footer />
      <FloatingWidgets />
    </>
  );
}
