"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";

export default function TermsAndConditions() {
  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs text-gold uppercase tracking-widest font-bold">Legals</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide mt-2">
            Terms & Conditions
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-xs md:text-sm text-brown-700 space-y-6 leading-relaxed">
          <p><strong>Effective Date: July 16, 2026</strong></p>
          <p>
            Welcome to the demonstration website for <strong>Kirthi Senthil Mahal</strong>. By accessing this demo website, you agree to comply with the terms detailed below.
          </p>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            1. Demonstration Nature
          </h3>
          <p>
            This website is a frontend sales demonstration created to showcase design architecture, booking wizard flows, and simulated planners. It does not represent a legally binding booking contract. Date reservations shown inside the Availability Calendar are for demonstration illustration only.
          </p>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            2. Intellectual Property
          </h3>
          <p>
            All text contents, custom calculators, design styles, and compiled layouts are protected assets. Photographic placeholders are generated AI models representing wedding arrangements and are intended solely for illustration.
          </p>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            3. Rental Guidelines Summary
          </h3>
          <p>
            For actual events hosted at Kirthi Senthil Mahal, renters must sign our standard offline venue lease. Standard rules require:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Strict compliance with sound limits set by local authorities.</li>
            <li>Damage security deposits prior to stage setup.</li>
            <li>Clean disposal of kitchen leftovers by the catering team.</li>
            <li>Adherence to check-in/check-out timing schedules.</li>
          </ul>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            4. Contact
          </h3>
          <p>
            For official bookings or lease contract templates, please contact our venue management office at +91 90929 63939.
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
