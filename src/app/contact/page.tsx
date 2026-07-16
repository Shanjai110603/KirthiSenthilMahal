"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/ui/FloatingWidgets";
import { useLanguage } from "@/context/LanguageContext";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const { language } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("booking");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  const contactTranslations = {
    sub: { en: "Get In Touch", ta: "தொடர்பு கொள்ள" },
    title: { en: "Contact Kirthi Senthil Mahal", ta: "கீர்த்தி செந்தில் மஹாலைத் தொடர்பு கொள்ள" },
    desc: { en: "Have questions about pricing, availability, or setup guidelines? Speak to our team.", ta: "கட்டண விவரங்கள், கிடைக்கும் தேதிகள் அல்லது மேடை வடிவமைப்பு பற்றி ஏதேனும் கேள்விகள் உள்ளதா? எங்களைத் தொடர்பு கொள்ளவும்." },
    
    leftTitle: { en: "Venue Location & Coordinates", ta: "மண்டப அமைவிடம் மற்றும் விவரங்கள்" },
    leftDesc: { en: "Located right on the key highway Dhali Road, Pallapalayam, Udumalaipettai, our venue is easy for guests arriving from Udumalpet town center and neighboring rural districts.", ta: "உடுமலைப்பேட்டையின் பிரதான தளி சாலையில், பள்ளபாளையத்தில் அமைந்துள்ள எமது திருமண மண்டபத்திற்கு உடுமலைப்பேட்டை டவுன் மற்றும் சுற்றியுள்ள பகுதிகளிலிருந்து எளிதாக வரலாம்." },
    
    card1: { en: "Address", ta: "முகவரி" },
    card2: { en: "Phone", ta: "தொலைபேசி" },
    card3: { en: "Email Contact", ta: "மின்னஞ்சல்" },
    card4: { en: "Business Hours", ta: "வேலை நேரம்" },
    card4Desc: { en: "Open All Days (24/7 for events)", ta: "அனைத்து நாட்களும் (நிகழ்ச்சிகளுக்கு 24/7)" },
    mapBtn: { en: "Open Google Maps", ta: "கூகிள் மேப்ஸ் திறக்கவும்" },

    formTitle: { en: "Quick Event Enquiry", ta: "விரைவான நிகழ்ச்சி விசாரணை" },
    formDesc: { en: "Fill out the quick enquiry sheet, and our management coordinator will contact you in under 12 hours.", ta: "இந்த எளிய படிவத்தை நிரப்பவும், எங்கள் நிகழ்வு மேலாளர் 12 மணி நேரத்திற்குள் உங்களைத் தொடர்பு கொள்வார்." },
    
    labelName: { en: "Your Name", ta: "உங்கள் பெயர்" },
    placeholderName: { en: "Enter name", ta: "பெயரை உள்ளிடவும்" },
    labelPhone: { en: "Phone Number", ta: "தொலைபேசி எண்" },
    placeholderPhone: { en: "Mobile contact number", ta: "கைபேசி எண்" },
    labelSubject: { en: "Enquiry Subject", ta: "விசாரணை தலைப்பு" },
    
    opt1: { en: "Wedding Hall Booking", ta: "திருமண மண்டப முன்பதிவு" },
    opt2: { en: "Rates and Packages enquiry", ta: "கட்டண விவரங்கள்" },
    opt3: { en: "Schedule a Site Visit", ta: "நேரில் பார்வையிட" },
    opt4: { en: "Other request", ta: "இதர கோரிக்கைகள்" },
    
    labelMsg: { en: "Details / Message", ta: "விவரம் / செய்தி" },
    placeholderMsg: { en: "Tell us about dates, guest sizes, and custom setups...", ta: "தேதி, விருந்தினர்கள் எண்ணிக்கை மற்றும் தேவைகள் பற்றி எழுதவும்..." },
    
    submitBtn: { en: "Send Enquiry Message", ta: "விசாரணையை அனுப்பவும்" },
    successTitle: { en: "Message Received!", ta: "செய்தி பெறப்பட்டது!" },
    successDesc: { en: "Thank you for contacting Kirthi Senthil Mahal. Our manager will call you back shortly.", ta: "கீர்த்தி செந்தில் மஹாலைத் தொடர்பு கொண்டதற்கு நன்றி. எங்கள் மேலாளர் விரைவில் உங்களைத் தொடர்பு கொள்வார்." },
    resetBtn: { en: "Send another message", ta: "மற்றொரு செய்தியை அனுப்ப" }
  };

  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-brown-900 border-b-2 border-gold text-white text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/exterior_view.png')` }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs text-gold uppercase tracking-widest font-bold">
            {language === "en" ? contactTranslations.sub.en : contactTranslations.sub.ta}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide mt-2">
            {language === "en" ? contactTranslations.title.en : contactTranslations.title.ta}
          </h1>
          <p className="text-sm text-brown-100 mt-4 max-w-xl mx-auto italic font-serif-luxury">
            {language === "en" ? contactTranslations.desc.en : contactTranslations.desc.ta}
          </p>
        </div>
      </section>

      {/* Split Details Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Details & Google Map */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-brown-900">
                  {language === "en" ? contactTranslations.leftTitle.en : contactTranslations.leftTitle.ta}
                </h3>
                <p className="text-xs text-brown-550 leading-relaxed">
                  {language === "en" ? contactTranslations.leftDesc.en : contactTranslations.leftDesc.ta}
                </p>
              </div>

              {/* Contact detail cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-brown-100 rounded-2xl bg-ivory/10 flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-brown-900">
                      {language === "en" ? contactTranslations.card1.en : contactTranslations.card1.ta}
                    </p>
                    <address className="not-italic text-brown-600 mt-1 leading-relaxed">
                      Dhali Road, Pallapalayam,<br />
                      Udumalaipettai, Tamil Nadu - 642112
                    </address>
                  </div>
                </div>

                <div className="p-4 border border-brown-100 rounded-2xl bg-ivory/10 flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-brown-900">
                      {language === "en" ? contactTranslations.card2.en : contactTranslations.card2.ta}
                    </p>
                    <a href="tel:+919092963939" className="text-brown-600 hover:text-gold block mt-1">
                      +91 90929 63939
                    </a>
                  </div>
                </div>

                <div className="p-4 border border-brown-100 rounded-2xl bg-ivory/10 flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-brown-900">
                      {language === "en" ? contactTranslations.card3.en : contactTranslations.card3.ta}
                    </p>
                    <a href="mailto:info@kirthisenthilmahal.com" className="text-brown-600 hover:text-gold block mt-1">
                      info@kirthisenthilmahal.com
                    </a>
                  </div>
                </div>

                <div className="p-4 border border-brown-100 rounded-2xl bg-ivory/10 flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-brown-900">
                      {language === "en" ? contactTranslations.card4.en : contactTranslations.card4.ta}
                    </p>
                    <p className="text-brown-600 mt-1">
                      {language === "en" ? contactTranslations.card4Desc.en : contactTranslations.card4Desc.ta}
                    </p>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="border-2 border-gold/20 rounded-3xl overflow-hidden shadow-xl aspect-video relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.364491953288!2d77.2346985!3d10.5507315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9d05df2dfb42b%3A0x6b1ccf772ffdfbd8!2sKirthi+Senthil+Mahal!5e0!3m2!1sen!2sin!4v1700000000000"
                  className="w-full h-full border-none"
                  allowFullScreen
                  loading="lazy"
                  title="Kirthi Senthil Mahal Google Maps"
                />
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="lg:col-span-6 bg-ivory/10 border border-gold/15 rounded-3xl p-6 md:p-8 shadow-xl">
              <h3 className="font-serif text-2xl font-bold text-brown-900 mb-2">
                {language === "en" ? contactTranslations.formTitle.en : contactTranslations.formTitle.ta}
              </h3>
              <p className="text-xs text-brown-550 mb-6 leading-relaxed">
                {language === "en" ? contactTranslations.formDesc.en : contactTranslations.formDesc.ta}
              </p>

              {!isSent ? (
                <form onSubmit={handleSendMessage} className="space-y-4 text-xs font-semibold">
                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">
                      {language === "en" ? contactTranslations.labelName.en : contactTranslations.labelName.ta}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={language === "en" ? contactTranslations.placeholderName.en : contactTranslations.placeholderName.ta}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">
                      {language === "en" ? contactTranslations.labelPhone.en : contactTranslations.labelPhone.ta}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={language === "en" ? contactTranslations.placeholderPhone.en : contactTranslations.placeholderPhone.ta}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">
                      {language === "en" ? contactTranslations.labelSubject.en : contactTranslations.labelSubject.ta}
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold"
                    >
                      <option value="booking">{language === "en" ? contactTranslations.opt1.en : contactTranslations.opt1.ta}</option>
                      <option value="pricing">{language === "en" ? contactTranslations.opt2.en : contactTranslations.opt2.ta}</option>
                      <option value="visit">{language === "en" ? contactTranslations.opt3.en : contactTranslations.opt3.ta}</option>
                      <option value="other">{language === "en" ? contactTranslations.opt4.en : contactTranslations.opt4.ta}</option>
                    </select>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-brown-800 uppercase tracking-widest text-[9px]">
                      {language === "en" ? contactTranslations.labelMsg.en : contactTranslations.labelMsg.ta}
                    </label>
                    <textarea
                      required
                      placeholder={language === "en" ? contactTranslations.placeholderMsg.en : contactTranslations.placeholderMsg.ta}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="w-full bg-white border border-brown-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gold hover:bg-gold-hover border border-gold-600 text-white font-bold rounded-xl uppercase text-xs tracking-widest transition-colors cursor-pointer shadow flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>{language === "en" ? contactTranslations.submitBtn.en : contactTranslations.submitBtn.ta}</span>
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-4"
                >
                  <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-brown-900">
                      {language === "en" ? contactTranslations.successTitle.en : contactTranslations.successTitle.ta}
                    </h4>
                    <p className="text-xs text-brown-550 mt-1 max-w-xs mx-auto leading-relaxed">
                      {language === "en" ? contactTranslations.successDesc.en : contactTranslations.successDesc.ta}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSent(false)}
                    className="text-xs text-gold-700 font-bold uppercase tracking-wider underline cursor-pointer"
                  >
                    {language === "en" ? contactTranslations.resetBtn.en : contactTranslations.resetBtn.ta}
                  </button>
                </motion.div>
              )}

            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWidgets />
    </>
  );
}
