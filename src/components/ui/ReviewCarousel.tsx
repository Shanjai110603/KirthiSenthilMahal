"use client";

import React from "react";
import { Star, Quote, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  textTa: string;
}

export const ReviewCarousel: React.FC = () => {
  const { language } = useLanguage();
  const reviews: Review[] = [
    {
      id: 1,
      name: "Ramesh Kumar",
      rating: 5,
      date: "2 months ago",
      text: "Beautiful venue, extremely spacious and located in a prime accessible spot. The stage setup is wide and dining hall can easily hold a massive crowd. Highly recommended for weddings!",
      textTa: "அழகான மண்டபம், மிகவும் விசாலமானது மற்றும் எளிதில் அணுகக்கூடிய முக்கிய இடத்தில் அமைந்துள்ளது. மேடை அமைப்பு மிகவும் பெரியது மற்றும் திருமணங்களுக்கு மிகவும் பரிந்துரைக்கப்படுகிறது!",
    },
    {
      id: 2,
      name: "Preethi S",
      rating: 5,
      date: "1 month ago",
      text: "Spacious car parking space was very helpful. Excellent ventilation and elegant lighting. The bridal rooms are spacious and fully equipped. Absolutely loved the ambiance.",
      textTa: "பரந்த வாகன நிறுத்துமிடம் மிகவும் பயனுள்ளதாக இருந்தது. சிறந்த காற்றோட்டம் மற்றும் நேர்த்தியான விளக்குகள். மணமகள் அறைகள் விசாலமானவை மற்றும் முழுமையாக பொருத்தப்பட்டுள்ளன.",
    },
    {
      id: 3,
      name: "Anandh",
      rating: 5,
      date: "3 weeks ago",
      text: "One of the best marriage halls in Udumalpet region. We hosted our sister's wedding reception here. The exterior lighting at night looks gorgeous. Clean rest rooms are a plus.",
      textTa: "உடுமலைப்பேட்டை வட்டாரத்தில் உள்ள மிகச் சிறந்த திருமண மண்டபங்களில் ஒன்று. எங்கள் சகோதரியின் திருமண வரவேற்பு விழாவை இங்கு நடத்தினோம். இரவு நேர விளக்குகள் அற்புதம்.",
    },
    {
      id: 4,
      name: "Senthil Balan",
      rating: 5,
      date: "3 months ago",
      text: "Amazing hospitality and professional management. The dining hall leaves plenty of space for buffet style. Well-maintained acoustics and seating structure. Five stars!",
      textTa: "அற்புதமான விருந்தோம்பல் மற்றும் தொழில்முறை மேலாண்மை. டைனிங் ஹால் பஃபே முறைக்கு போதுமான இடத்தை வழங்குகிறது. நன்கு பராமரிக்கப்பட்ட ஒலி அமைப்பு.",
    },
    {
      id: 5,
      name: "Rajeshwaran G",
      rating: 5,
      date: "2 weeks ago",
      text: "Located near Madathur Pirivu with great road access. Ideal venue for both grand celebrations and corporate seminars. Generator backup was flawless during power cuts.",
      textTa: "மடாத்தூர் பிரிவு அருகில் சிறந்த சாலை வசதியுடன் அமைந்துள்ளது. பிரமாண்ட விழாக்கள் மற்றும் கார்ப்பரேட் கருத்தரங்குகள் இரண்டிற்கும் ஏற்ற இடம். ஜெனரேட்டர் பேக்கப் அருமை.",
    },
  ];

  return (
    <div className="w-full overflow-hidden py-6">
      {/* Google Badge Summary */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold-700 px-4 py-2 rounded-full border border-gold/30 mb-4 shadow-sm">
          <Award className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Trusted Venue in Udumalpet</span>
        </div>
        <div className="flex items-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 text-gold fill-gold" />
          ))}
        </div>
        <h3 className="font-serif text-3xl font-bold tracking-wide text-brown-900">
          ⭐ 4.6 / 5 Google Rating
        </h3>
        <p className="text-sm text-brown-500 mt-2 font-medium">
          Based on 189 Verified Customer Google Reviews
        </p>
      </div>

      {/* Infinite Rolling Row (CSS Marquee Style) */}
      <div className="relative w-full flex items-center overflow-x-hidden">
        {/* Shadow Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ivory to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ivory to-transparent z-10 pointer-events-none" />

        {/* Scrolling Cards Wrapper */}
        <div className="flex space-x-6 animate-[marquee_45s_linear_infinite] whitespace-nowrap hover:[animation-play-state:paused] py-4">
          {/* Output duplicate sets for infinite scroll loop */}
          {[...reviews, ...reviews].map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className="inline-block w-[300px] md:w-[400px] bg-white border border-gold/15 rounded-2xl p-6 shadow-md hover:shadow-lg hover:border-gold/40 transition-all duration-300 whitespace-normal"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-serif font-bold text-brown-900">{review.name}</h4>
                  <span className="text-[10px] text-brown-400 font-medium">{review.date}</span>
                </div>
                <div className="flex text-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold" />
                  ))}
                </div>
              </div>

              <div className="relative">
                <Quote className="w-8 h-8 text-gold/10 absolute -left-2 -top-3" />
                <p className="text-xs md:text-sm text-brown-700 italic leading-relaxed relative z-10">
                  "{language === "en" ? review.text : review.textTa}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Custom Keyframe styling injected */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};
