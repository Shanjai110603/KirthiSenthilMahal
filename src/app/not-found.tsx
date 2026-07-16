"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { HelpCircle, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      
      {/* 404 Visual Content */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center bg-ivory text-center px-4 pt-32 pb-16">
        {/* Backdrop visual */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gold/5 filter blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-md mx-auto">
          <HelpCircle className="w-16 h-16 text-gold mx-auto animate-bounce" />
          <h1 className="font-serif text-5xl font-bold text-brown-900 tracking-wide">404</h1>
          <h2 className="font-serif text-2xl font-bold text-brown-850">Page Not Found</h2>
          <p className="text-xs text-brown-600 leading-relaxed max-w-sm mx-auto">
            The page you are looking for does not exist or has been moved. Let us guide you back to our main celebrations sheet.
          </p>

          <div className="pt-4">
            <Link href="/">
              <button className="px-6 py-3 bg-gold hover:bg-gold-hover text-white text-xs font-bold uppercase tracking-widest rounded-full transition-colors cursor-pointer shadow-md inline-flex items-center space-x-1.5">
                <span>Go Back Home</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
