"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Phone, MapPin, ArrowUp, Calendar } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export const FloatingWidgets: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const phoneNum = "+919092963939";
  const whatsappUrl = `https://wa.me/919092963939?text=Hello%2C%20I%20am%20inquiring%20about%20booking%20availability%20at%20Kirthi%20Senthil%20Mahal%20for%20an%20event.`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=Kirthi+Senthil+Mahal+Udumalpet`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="pointer-events-auto p-3 bg-brown-900 text-gold hover:bg-gold hover:text-white rounded-full shadow-lg border border-gold/30 transition-all duration-300 focus:outline-none"
            aria-label="Scroll to top"
            whileHover={{ y: -4 }}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating CTA Menu Trigger (Mobile friendly) */}
      <div className="flex flex-col items-end space-y-2 pointer-events-auto">
        {/* Expanded widgets list */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex flex-col items-end space-y-2 mb-2"
            >
              {/* Call */}
              <motion.a
                href={`tel:${phoneNum}`}
                className="flex items-center space-x-2 bg-white text-brown-900 border border-gold px-4 py-2 rounded-full shadow-md hover:bg-brown-50"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-xs font-bold tracking-wider uppercase">Call Us</span>
                <div className="p-1.5 bg-gold-600 text-white rounded-full">
                  <Phone className="w-3.5 h-3.5" />
                </div>
              </motion.a>

              {/* Directions */}
              <motion.a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-white text-brown-900 border border-gold px-4 py-2 rounded-full shadow-md hover:bg-brown-50"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-xs font-bold tracking-wider uppercase">Directions</span>
                <div className="p-1.5 bg-brown-800 text-white rounded-full">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
              </motion.a>

              {/* Book Visit */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center"
              >
                <Link
                  href="/booking"
                  className="flex items-center space-x-2 bg-white text-brown-900 border border-gold px-4 py-2 rounded-full shadow-md hover:bg-brown-50"
                >
                  <span className="text-xs font-bold tracking-wider uppercase">Book Visit</span>
                  <div className="p-1.5 bg-gold text-white rounded-full">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary Contact widget: WhatsApp Floating Button */}
        <div className="flex items-center space-x-2 pointer-events-auto">
          {/* Quick Info text on hover (hidden on small mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden sm:block glassmorphism px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-semibold text-brown-900 shadow"
          >
            Need Help? Chat on WhatsApp
          </motion.div>

          {/* WhatsApp toggle / button */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-emerald-500 text-white rounded-full shadow-xl hover:bg-emerald-600 focus:outline-none flex items-center justify-center border border-emerald-400/20"
            whileHover={{ scale: 1.1, rotate: 5 }}
            onClick={(e) => {
              // Toggle menu expansion alongside opening link
              setIsExpanded(!isExpanded);
            }}
          >
            <MessageCircle className="w-6 h-6 fill-current" />
          </motion.a>
        </div>
      </div>
    </div>
  );
};
