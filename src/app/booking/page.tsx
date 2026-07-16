"use client";

import React, { useState, Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { AvailabilityCalendar } from "@/components/ui/AvailabilityCalendar";
import { BookingWizard } from "@/components/ui/BookingWizard";
import { useSearchParams } from "next/navigation";
import { CalendarRange, Sparkles, CheckCircle2 } from "lucide-react";

// Suspense wrap for query parameters
function BookingContent() {
  const searchParams = useSearchParams();
  
  // Read params pre-filled from Home page
  const queryDate = searchParams?.get("date") || "";
  const queryGuests = searchParams?.get("guests") || "600";
  const queryEvent = searchParams?.get("event") || "wedding";

  const [selectedDate, setSelectedDate] = useState(queryDate);

  const handleDateSelect = (date: Date) => {
    // Format date as YYYY-MM-DD for the form field
    const formatted = date.toISOString().split("T")[0];
    setSelectedDate(formatted);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Calendar Column */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white border border-gold/15 rounded-3xl p-6 shadow-md">
          <h3 className="font-serif text-xl font-bold text-brown-900 mb-2 flex items-center">
            <CalendarRange className="w-5 h-5 text-gold mr-2" />
            1. Select Event Date
          </h3>
          <p className="text-xs text-brown-500 mb-6 leading-relaxed">
            Select an open date (Green or Yellow) from the calendar to pre-fill the booking enquiry form.
          </p>
          
          <AvailabilityCalendar onSelectDate={handleDateSelect} />
        </div>

        {/* Small tips */}
        <div className="bg-brown-900/5 border border-brown-100 rounded-2xl p-5 space-y-3">
          <h4 className="font-serif font-bold text-brown-900 text-sm flex items-center">
            <Sparkles className="w-4 h-4 text-gold mr-1.5" />
            Muhurtham Dates Notice
          </h4>
          <ul className="space-y-2 text-xs text-brown-700">
            <li className="flex items-start">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mr-2 mt-0.5" />
              <span>We recommend booking 6 to 9 months in advance for peak wedding season Muhurtham dates.</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mr-2 mt-0.5" />
              <span>Weekdays and non-season dates are eligible for custom price adjustments.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Form Column */}
      <div className="lg:col-span-7">
        <div className="space-y-4">
          <div className="text-center lg:text-left">
            <span className="text-xs font-bold text-gold-700 uppercase tracking-widest">Enquiry Sheet</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-brown-900 mt-1">
              2. Event Details & Configuration
            </h2>
            <p className="text-xs text-brown-500 mt-1">
              Please fill out this checklist to compile details for the venue manager.
            </p>
          </div>
          
          <BookingWizard 
            prefilledDate={selectedDate} 
            prefilledGuests={queryGuests} 
            prefilledEvent={queryEvent} 
          />
        </div>
      </div>
    </div>
  );
}

export default function Booking() {
  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/exterior_view.png')` }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs text-gold uppercase tracking-widest font-bold">Booking Sheets</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide mt-2">
            Check Availability & Book Venue
          </h1>
          <p className="text-sm text-brown-100 mt-4 max-w-xl mx-auto italic font-serif-luxury">
            Enter details to generate booking sheets and consult our event coordinators.
          </p>
        </div>
      </section>

      {/* Main Form content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={
            <div className="text-center py-20 font-semibold text-brown-600">
              Loading calendar and booking configs...
            </div>
          }>
            <BookingContent />
          </Suspense>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
