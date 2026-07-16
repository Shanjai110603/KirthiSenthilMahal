"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, DoorOpen, Sparkles, Utensils, GlassWater, ParkingCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface TimelineItem {
  id: number;
  title: string;
  titleTa: string;
  desc: string;
  descTa: string;
  icon: React.ReactNode;
  image: string;
}

export const WalkthroughTimeline: React.FC = () => {
  const timelineItems: TimelineItem[] = [
    {
      id: 1,
      title: "1. The Grand Entrance",
      titleTa: "1. பிரமாண்ட நுழைவாயில்",
      desc: "Welcome your guests through our majestic entryway, designed with wide gates, pristine pathways, and premium landscaping that creates an immediate luxury resort feel.",
      descTa: "அகலமான வாயில்கள், அழகான பாதைகள் மற்றும் பசுமையான நிலப்பரப்புடன் உங்கள் விருந்தினர்களை வரவேற்கும் பிரமாண்ட நுழைவாயில்.",
      icon: <Compass className="w-6 h-6 text-gold" />,
      image: "/images/exterior_view.png",
    },
    {
      id: 2,
      title: "2. Welcome Lobby & Foyer",
      titleTa: "2. வரவேற்பு மண்டபம் & லோபி",
      desc: "A spacious, air-conditioned reception foyer featuring high-end glass installations, elegant seating arrangements, and beautiful photo booths to welcome guests in absolute comfort.",
      descTa: "விருந்தினர்களை வரவேற்க சொகுசு வசதிகள் கொண்ட ஏர்-கண்டிஷன் செய்யப்பட்ட விசாலமான வரவேற்பு கூடம்.",
      icon: <DoorOpen className="w-6 h-6 text-gold" />,
      image: "/images/bridal_suite.png", // Stand-in for luxury interior
    },
    {
      id: 3,
      title: "3. Main Wedding Auditorium",
      titleTa: "3. பிரதான திருமண அரங்கம்",
      desc: "The crown jewel of Kirthi Senthil Mahal. A high-ceilinged, grand hall with a capacity of 1000+ guests, featuring acoustic layouts, modern lighting, and a state-of-the-art stage.",
      descTa: "1000+ விருந்தினர்கள் அமரக்கூடிய பிரமாண்டமான அரங்கம், நவீன விளக்குகள் மற்றும் அதிநவீன மேடையைக் கொண்டது.",
      icon: <Sparkles className="w-6 h-6 text-gold" />,
      image: "/images/wedding_stage.png",
    },
    {
      id: 4,
      title: "4. Premium Dining Hall",
      titleTa: "4. அதிநவீன உணவருந்தும் கூடம்",
      desc: "A separate, highly sanitary dining hall accommodating 250+ guests per batch. Perfectly structured for traditional South Indian leaf-service and buffet catering.",
      descTa: "ஒரே நேரத்தில் 250+ விருந்தினர்கள் அமர்ந்து உண்ணக்கூடிய தனித்துவமான மற்றும் சுகாதாரமான உணவுக் கூடம்.",
      icon: <Utensils className="w-6 h-6 text-gold" />,
      image: "/images/dining_hall.png",
    },
    {
      id: 5,
      title: "5. Outdoor Reception & Evening Lawn",
      titleTa: "5. வரவேற்பு பகுதி மற்றும் மாலை புல்வெளி",
      desc: "Enjoy starry receptions and modern evening setups on our beautiful open-air courtyard areas, illuminated with customized fairy light canopies and stunning backdrops.",
      descTa: "மாலை நேர வரவேற்பு விழாக்களுக்கு ஏற்றவாறு விண்மீன்கள் மற்றும் மின்விளக்குகள் ஒளிரும் திறந்தவெளி முற்றம்.",
      icon: <GlassWater className="w-6 h-6 text-gold" />,
      image: "/images/reception_setup.png",
    },
    {
      id: 6,
      title: "6. Secure Ample Parking",
      titleTa: "6. விசாலமான வாகன நிறுத்துமிடம்",
      desc: "A fully secured parking zone right inside the premises, capable of accommodating over 150+ cars and multiple luxury buses with CCTV security surveillance.",
      descTa: "150+ கார்கள் மற்றும் பல சொகுசு பேருந்துகளை நிறுத்தக்கூடிய பாதுகாப்பான மற்றும் விசாலமான பார்க்கிங் ஏரியா.",
      icon: <ParkingCircle className="w-6 h-6 text-gold" />,
      image: "/images/drone_view.png",
    },
  ];

  const { language } = useLanguage();

  return (
    <div className="relative">
      {/* Central Line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-gold via-brown-200 to-gold/30 hidden lg:block" />

      <div className="space-y-16 lg:space-y-24 relative">
        {timelineItems.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={item.id}
              className={`flex flex-col lg:flex-row items-center justify-between ${
                isEven ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Left/Right Text Column */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="w-full lg:w-[45%] flex flex-col space-y-4"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-brown-900 text-gold rounded-full border border-gold/30 shadow-md">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-wide text-brown-900 lg:hidden">
                    {language === "en" ? item.title : item.titleTa}
                  </h3>
                  <h3 className="font-serif text-2xl font-bold tracking-wide text-brown-900 hidden lg:block">
                    {language === "en" ? item.title : item.titleTa}
                  </h3>
                </div>

                <p className="text-sm text-brown-600 leading-relaxed">
                  {language === "en" ? item.desc : item.descTa}
                </p>
              </motion.div>

              {/* Central Dot Node */}
              <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-ivory border-4 border-gold rounded-full z-10 hidden lg:block" />

              {/* Left/Right Image Column */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="w-full lg:w-[45%] mt-6 lg:mt-0"
              >
                <div className="relative group overflow-hidden rounded-2xl border border-gold/25 shadow-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[220px] md:h-[300px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brown-900/40 to-transparent pointer-events-none" />
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
