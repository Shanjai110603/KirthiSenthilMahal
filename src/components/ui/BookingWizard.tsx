"use client";

import React, { useState, useEffect } from "react";
import { Check, ArrowRight, ArrowLeft, Send, Sparkles, Calendar, Users, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface BookingWizardProps {
  prefilledDate?: string;
  prefilledGuests?: string;
  prefilledEvent?: string;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({
  prefilledDate = "",
  prefilledGuests = "500",
  prefilledEvent = "wedding",
}) => {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [eventType, setEventType] = useState(prefilledEvent);
  const [guestsCount, setGuestsCount] = useState(prefilledGuests);
  const [eventDate, setEventDate] = useState(prefilledDate);
  const [timeSlot, setTimeSlot] = useState("full_day"); // morning, evening, full_day
  const [includeCatering, setIncludeCatering] = useState("no");
  const [includeDecor, setIncludeDecor] = useState("yes");
  
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  // Update states if prefilled props change
  useEffect(() => {
    if (prefilledDate) setEventDate(prefilledDate);
    if (prefilledGuests) setGuestsCount(prefilledGuests);
    if (prefilledEvent) setEventType(prefilledEvent);
  }, [prefilledDate, prefilledGuests, prefilledEvent]);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#C9A227", "#3E2723", "#FAF7F2", "#E4C87F"],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    triggerConfetti();
  };

  // Generate WhatsApp text message
  const getWhatsAppLink = () => {
    const slotLabel = timeSlot === "full_day" ? "Full Day" : timeSlot === "morning" ? "Morning Muhurtham" : "Evening Reception";
    const text = `Hello Kirthi Senthil Mahal,%0A%0AI would like to enquire about venue booking.%0A%0A*Enquiry Details:*%0A- *Client Name:* ${clientName}%0A- *Phone:* ${clientPhone}%0A- *Event Type:* ${eventType.toUpperCase()}%0A- *Date:* ${eventDate}%0A- *Time Slot:* ${slotLabel}%0A- *Expected Guests:* ${guestsCount}%0A- *Catering Setup Needed:* ${includeCatering.toUpperCase()}%0A- *Decoration Support:* ${includeDecor.toUpperCase()}%0A- *Notes:* ${additionalNotes || "None"}%0A%0APlease check availability. Thank you!`;
    return `https://wa.me/919092963939?text=${text}`;
  };

  return (
    <div className="bg-white border border-gold/20 rounded-3xl p-6 md:p-8 shadow-xl max-w-xl mx-auto overflow-hidden">
      {!isSuccess ? (
        <form onSubmit={handleSubmit}>
          {/* Steps Progress Header */}
          <div className="flex items-center justify-between mb-8 border-b border-brown-50 pb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
              Step {step} of 4
            </span>
            <div className="flex space-x-1.5">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`w-8 h-1 rounded-full transition-all duration-300 ${
                    s <= step ? "bg-gold" : "bg-brown-100"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step Contents */}
          <div className="min-h-[220px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 text-xs font-semibold"
                >
                  <h3 className="font-serif text-lg font-bold text-brown-900 mb-2">Event Information</h3>
                  
                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Event Type</label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                    >
                      <option value="wedding">Wedding Ceremony</option>
                      <option value="reception">Wedding Reception</option>
                      <option value="engagement">Engagement Ceremony</option>
                      <option value="corporate">Corporate Meeting / Seminar</option>
                      <option value="family">Family Celebration / Birthday</option>
                    </select>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Estimated Guest Count</label>
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(e.target.value)}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                    >
                      <option value="300">Up to 300 Guests</option>
                      <option value="600">300 to 600 Guests</option>
                      <option value="1000">600 to 1000 Guests</option>
                      <option value="1200">1000+ Guests</option>
                    </select>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 text-xs font-semibold"
                >
                  <h3 className="font-serif text-lg font-bold text-brown-900 mb-2">Date & Time Settings</h3>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Event Date</label>
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Time Slot</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "morning", label: "Morning" },
                        { id: "evening", label: "Evening" },
                        { id: "full_day", label: "Full Day" },
                      ].map((slot) => (
                        <button
                          type="button"
                          key={slot.id}
                          onClick={() => setTimeSlot(slot.id)}
                          className={`py-2 px-1 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            timeSlot === slot.id
                              ? "bg-brown-900 text-white border-brown-900"
                              : "bg-white border-brown-250 text-brown-700 hover:bg-brown-50"
                          }`}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 text-xs font-semibold"
                >
                  <h3 className="font-serif text-lg font-bold text-brown-900 mb-2">Catering & Styling Setup</h3>

                  <div className="flex flex-col space-y-2">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Do you need our Catering support?</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center text-xs font-semibold text-brown-800 cursor-pointer">
                        <input
                          type="radio"
                          name="catering"
                          value="yes"
                          checked={includeCatering === "yes"}
                          onChange={() => setIncludeCatering("yes")}
                          className="mr-2 accent-gold"
                        />
                        Yes (South Indian Leaf setup)
                      </label>
                      <label className="flex items-center text-xs font-semibold text-brown-800 cursor-pointer">
                        <input
                          type="radio"
                          name="catering"
                          value="no"
                          checked={includeCatering === "no"}
                          onChange={() => setIncludeCatering("no")}
                          className="mr-2 accent-gold"
                        />
                        No (Bringing Outside Catering)
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Do you need stage decoration support?</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center text-xs font-semibold text-brown-800 cursor-pointer">
                        <input
                          type="radio"
                          name="decor"
                          value="yes"
                          checked={includeDecor === "yes"}
                          onChange={() => setIncludeDecor("yes")}
                          className="mr-2 accent-gold"
                        />
                        Yes (Coordinator guidance)
                      </label>
                      <label className="flex items-center text-xs font-semibold text-brown-800 cursor-pointer">
                        <input
                          type="radio"
                          name="decor"
                          value="no"
                          checked={includeDecor === "no"}
                          onChange={() => setIncludeDecor("no")}
                          className="mr-2 accent-gold"
                        />
                        No (Arranging custom decorators)
                      </label>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 text-xs font-semibold"
                >
                  <h3 className="font-serif text-lg font-bold text-brown-900 mb-2">Guest Contact Details</h3>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter full name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1">
                      <label className="text-brown-800 uppercase tracking-widest text-[9px]">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="Mobile number"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div className="flex flex-col space-y-1">
                      <label className="text-brown-800 uppercase tracking-widest text-[9px]">Email ID (Optional)</label>
                      <input
                        type="email"
                        placeholder="mail@example.com"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">Additional Requirements</label>
                    <textarea
                      placeholder="Provide specific notes (e.g., number of accommodation rooms, specific decor layout)..."
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      rows={2}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold resize-none"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-brown-50 mt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center space-x-1.5 px-4 py-2.5 border border-brown-200 rounded-full text-xs font-bold text-brown-800 uppercase tracking-wider hover:bg-brown-50 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center space-x-1.5 px-6 py-2.5 bg-brown-900 text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brown-800 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center space-x-1.5 px-6 py-2.5 bg-gold hover:bg-gold-hover border border-gold-600 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Generate Booking Sheet</span>
              </button>
            )}
          </div>
        </form>
      ) : (
        /* Success State */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-6 space-y-6 text-xs font-semibold"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 flex items-center justify-center">
            <Check className="w-8 h-8" />
          </div>
          
          <div>
            <h3 className="font-serif text-2xl font-bold text-brown-900">Enquiry Sheet Created!</h3>
            <p className="text-brown-500 mt-1 max-w-sm mx-auto leading-relaxed">
              Your planning sheet for the event on <strong>{eventDate}</strong> has been generated successfully.
            </p>
          </div>

          {/* Compilation Summary */}
          <div className="bg-brown-900/5 border border-brown-100 rounded-2xl p-4 text-left max-w-md mx-auto space-y-2">
            <h4 className="font-serif font-bold text-brown-900 text-sm border-b border-brown-50 pb-1.5 flex items-center">
              <Sparkles className="w-4 h-4 text-gold mr-1" /> Summary details
            </h4>
            <div className="space-y-1.5 text-xs text-brown-700">
              <p><strong>Client Name:</strong> {clientName}</p>
              <p><strong>Event Date:</strong> {eventDate}</p>
              <p><strong>Guests:</strong> {guestsCount} Guests</p>
              <p><strong>Time Slot:</strong> {timeSlot.toUpperCase()}</p>
              <p><strong>Outside Catering:</strong> {includeCatering === "no" ? "Yes" : "No"}</p>
            </div>
          </div>

          <div className="pt-4 flex flex-col space-y-3">
            {/* Primary Action: Direct WhatsApp Manager */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-md transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Send Enquiry to WhatsApp Manager</span>
            </a>
            
            {/* Secondary Action */}
            <button
              onClick={() => {
                setIsSuccess(false);
                setStep(1);
                setClientName("");
                setClientPhone("");
              }}
              className="text-brown-500 hover:text-gold text-xs font-bold uppercase tracking-wider py-1 cursor-pointer"
            >
              Configure Another Enquiry
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
