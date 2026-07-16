"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Phone, Mail, MapPin, ShieldCheck, Clock, Award } from "lucide-react";

const Instagram = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const mockInstaPosts = [
    { id: 1, img: "/images/wedding_stage.png", url: "https://www.instagram.com/kirthisenthilauditorium/" },
    { id: 2, img: "/images/dining_hall.png", url: "https://www.instagram.com/kirthisenthilauditorium/" },
    { id: 3, img: "/images/exterior_view.png", url: "https://www.instagram.com/kirthi_senthil_auditorium/" },
    { id: 4, img: "/images/bridal_suite.png", url: "https://www.instagram.com/kirthisenthilauditorium/" },
    { id: 5, img: "/images/reception_setup.png", url: "https://www.instagram.com/kirthi_senthil_auditorium/" },
    { id: 6, img: "/images/drone_view.png", url: "https://www.instagram.com/kirthisenthilauditorium/" },
  ];

  return (
    <footer className="bg-brown-900 text-brown-100 border-t-2 border-gold pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand and Description */}
          <div className="flex flex-col space-y-4">
            <span className="font-serif text-2xl font-bold tracking-wide text-white">
              Kirthi Senthil Mahal
            </span>
            <p className="text-sm text-brown-200 leading-relaxed">
              {t("footerDesc")}
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <div className="flex text-gold">
                {"★".repeat(5)}
              </div>
              <span className="text-sm font-semibold text-white">
                4.6 / 5
              </span>
              <span className="text-xs text-brown-300">
                (189 Google Reviews)
              </span>
            </div>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-4">
              <a
                href="https://www.instagram.com/kirthisenthilauditorium/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-gold hover:bg-white/10 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.justdial.com/Udumalpet/Kirthi-Senthil-Auditorium-Pallapalayam/9999P4252-4252-221225012827-G2J2_BZDET"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white hover:text-gold hover:bg-white/10 transition-all uppercase tracking-wider"
              >
                Justdial
              </a>
              <a
                href="https://www.google.com/maps?q=Kirthi+Senthil+Mahal+Udumalpet"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white hover:text-gold hover:bg-white/10 transition-all uppercase tracking-wider"
              >
                Google Profile
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif text-lg font-bold tracking-wide mb-6 pb-2 border-b border-gold/20 inline-block">
              {t("quickLinks")}
            </h3>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  {t("navHome")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  {t("navAbout")}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold transition-colors">
                  {t("navGallery")}
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-gold transition-colors">
                  {t("navFacilities")}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-gold transition-colors">
                  {t("navEvents")}
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-gold transition-colors">
                  {t("navBooking")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  {t("navContact")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gold transition-colors text-xs text-brown-400">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Address & Hours */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-white font-serif text-lg font-bold tracking-wide mb-2 pb-2 border-b border-gold/20 inline-block self-start">
              Contact & Hours
            </h3>
            <div className="flex items-start space-x-3 text-sm text-brown-200">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <address className="not-italic leading-relaxed">
                Dhali Road, Pallapalayam,<br />
                Udumalaipettai, Tamil Nadu – 642112<br />
                India
              </address>
            </div>
            <div className="flex items-center space-x-3 text-sm text-brown-200">
              <Phone className="w-5 h-5 text-gold shrink-0" />
              <a href="tel:+919092963939" className="hover:text-gold transition-colors">
                +91 90929 63939
              </a>
            </div>
            <div className="flex items-start space-x-3 text-sm text-brown-200 pt-2 border-t border-white/5">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">{t("businessHours")}</p>
                <p className="text-xs text-brown-300">{t("allDays")}</p>
              </div>
            </div>
          </div>

          {/* Instagram Feed Section */}
          <div>
            <h3 className="text-white font-serif text-lg font-bold tracking-wide mb-6 pb-2 border-b border-gold/20 inline-block">
              Instagram Showcase
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {mockInstaPosts.map((post) => (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group block aspect-square bg-brown-800 overflow-hidden rounded border border-white/5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.img}
                    alt="Instagram Post Mock"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <Instagram className="w-5 h-5 text-gold" />
                  </div>
                </a>
              ))}
            </div>
            <p className="text-[10px] text-brown-400 mt-2 italic">
              Follow @kirthisenthilauditorium
            </p>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-brown-400">
          <p>© {new Date().getFullYear()} Kirthi Senthil Mahal. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center">
            <ShieldCheck className="w-4 h-4 text-gold mr-1" />
            Designed as a Premium Venue Demonstration Website
          </p>
        </div>
      </div>
    </footer>
  );
};
