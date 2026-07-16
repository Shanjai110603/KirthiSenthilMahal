"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X, Globe, Calendar, Phone, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t("navHome") },
    { href: "/about", label: t("navAbout") },
    { href: "/gallery", label: t("navGallery") },
    { href: "/facilities", label: t("navFacilities") },
    { href: "/events", label: t("navEvents") },
    { href: "/booking", label: t("navBooking") },
    { href: "/contact", label: t("navContact") },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ta" : "en");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-ivory/95 backdrop-blur-md shadow-md border-b border-gold/15"
          : "py-6 bg-gradient-to-b from-brown-900/60 to-transparent"
      }`}
    >
      <div className="w-full px-4 sm:px-8 xl:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col group">
            <span
              className={`font-serif text-xl md:text-2xl font-bold tracking-wide transition-colors duration-300 ${
                isScrolled ? "text-brown-900" : "text-white"
              } group-hover:text-gold`}
            >
              Kirthi Senthil Mahal
            </span>
            <span
              className={`text-[9px] md:text-[10px] uppercase tracking-[0.25em] font-medium transition-colors duration-300 ${
                isScrolled ? "text-gold-700" : "text-gold-200"
              }`}
            >
              {t("heroSubtitle")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6">
            {navLinks.filter(l => l.href !== "/booking").map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[11px] xl:text-xs font-bold tracking-widest uppercase transition-colors duration-300 ${
                    isActive
                      ? isScrolled
                        ? "text-gold-600 font-bold"
                        : "text-gold-300 font-bold"
                      : isScrolled
                      ? "text-brown-850 hover:text-gold"
                      : "text-white/90 hover:text-gold-200"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className={`absolute bottom-0 left-0 w-full h-0.5 ${
                        isScrolled ? "bg-gold" : "bg-gold-200"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Language Switch & CTA */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-5">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                isScrolled
                  ? "border-brown-200 text-brown-850 hover:bg-brown-50 hover:border-gold"
                  : "border-white/20 text-white hover:bg-white/10 hover:border-gold-200"
              }`}
              title="Switch Language / மொழி மாற்று"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === "en" ? "தமிழ்" : "English"}</span>
            </button>

            {/* Book Now Button */}
            <Link href="/booking">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`relative px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 border shadow-md cursor-pointer ${
                  isScrolled
                    ? "bg-gold text-white border-gold-600 hover:bg-gold-hover"
                    : "bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-gold"
                }`}
              >
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t("btnBookNow")}</span>
                </div>
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button & Toggles */}
          <div className="flex items-center space-x-4 lg:hidden">
            <button
              onClick={toggleLanguage}
              className={`flex items-center justify-center p-2 rounded-full border ${
                isScrolled
                  ? "border-brown-200 text-brown-800"
                  : "border-white/20 text-white"
              }`}
            >
              <Globe className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${
                isScrolled ? "text-brown-900" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Slide-out */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-ivory border-b border-gold/20 overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-2.5 rounded-lg text-base font-semibold tracking-wide uppercase transition-colors ${
                      isActive
                        ? "bg-gold/15 text-gold-700 border-l-4 border-gold"
                        : "text-brown-850 hover:bg-brown-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-4 px-4 flex flex-col space-y-3">
                <Link href="/booking" className="w-full">
                  <button className="w-full py-3 bg-gold text-white font-bold rounded-lg shadow-md hover:bg-gold-hover uppercase text-sm tracking-wider flex items-center justify-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{t("btnBookNow")}</span>
                  </button>
                </Link>

                <div className="flex items-center justify-between text-xs text-brown-500 pt-2 border-t border-brown-100">
                  <span className="flex items-center">
                    <Award className="w-3.5 h-3.5 text-gold mr-1" />
                    ⭐ 4.6 (189 reviews)
                  </span>
                  <a href="tel:+919092963939" className="flex items-center text-gold-700 font-semibold">
                    <Phone className="w-3.5 h-3.5 mr-1" />
                    +91 90929 63939
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
