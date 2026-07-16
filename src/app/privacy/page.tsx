"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs text-gold uppercase tracking-widest font-bold">Legals</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide mt-2">
            Privacy Policy
          </h1>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-xs md:text-sm text-brown-700 space-y-6 leading-relaxed">
          <p><strong>Effective Date: July 16, 2026</strong></p>
          <p>
            Kirthi Senthil Mahal operates this demonstration website to showcase the digital experience and inquiry wizard features of our venue located at Dhali Road, Pallapalayam, Udumalaipettai, Tamil Nadu. We are highly committed to protecting the privacy of our visitors.
          </p>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            1. Information We Collect
          </h3>
          <p>
            We only collect information that you explicitly enter inside our interactive Booking Wizard and Contact/Enquiry forms (such as your Name, Phone Number, Email, and Event date preferences). This is used solely to demonstrate booking actions and generate formatted WhatsApp link texts.
          </p>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            2. How We Use Information
          </h3>
          <p>
            The details compiled inside the calculators or booking sheet wizard are stored locally inside your browser session to render mock sheets. They are not stored in any external database on this demo version. Selecting "Send to WhatsApp" transfers the formatted summary into your device's native WhatsApp chat to contact the manager.
          </p>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            3. Cookies & Analytics
          </h3>
          <p>
            This demo does not place tracking trackers or marketing pixels. We use standard browser local storage configurations to persist selected language preferences ('en' or 'ta') for your layout view.
          </p>

          <h3 className="font-serif text-lg font-bold text-brown-900 pt-4 border-b border-brown-100 pb-1">
            4. Contact
          </h3>
          <p>
            For any enquiries regarding this demonstration site or official venue rentals, please reach out directly at +91 90929 63939 or visit us at Dhali Road, Pallapalayam, Udumalaipettai, Tamil Nadu – 642112.
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
