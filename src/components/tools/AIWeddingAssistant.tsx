"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Check, PhoneCall, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Message {
  id: number;
  sender: "bot" | "user";
  text: string;
  options?: { label: string; action: string }[];
}

export const AIWeddingAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: "Namaste! Welcome to Kirthi Senthil Mahal. I am your AI Event Planning Assistant. How can I help you plan your celebration today?",
      options: [
        { label: "Traditional Wedding (800+ guests)", action: "wedding_large" },
        { label: "Intimate Engagement (300 guests)", action: "engagement" },
        { label: "Corporate Conference (400 guests)", action: "corporate" },
        { label: "View Available Services", action: "services" },
      ],
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const respondToUser = (actionCode: string, userText: string) => {
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = "";
      let botOptions: { label: string; action: string }[] = [];

      switch (actionCode) {
        case "wedding_large":
          botResponse =
            "For a grand wedding with 800+ guests, Kirthi Senthil Mahal is the premier choice. Our main auditorium easily seats 1000+ guests with central air conditioning. Our dining hall can seat 250 guests per batch for traditional South Indian leaf service. We recommend booking at least 6 to 9 months in advance. Would you like to check dates?";
          botOptions = [
            { label: "Check Open Dates", action: "check_dates" },
            { label: "Calculate Wedding Budget", action: "calc_budget" },
          ];
          break;
        case "engagement":
          botResponse =
            "An intimate ceremony of 300 guests fits beautifully! We can organize a cozy seating layout in the main hall. Our modern stage setup, customizable lighting, and deluxe bridal suites are fully included. Engagement packages are highly customizable. Would you like us to call you?";
          botOptions = [
            { label: "Request Phone Call", action: "request_call" },
            { label: "Check Dining Options", action: "dining_options" },
          ];
          break;
        case "corporate":
          botResponse =
            "Kirthi Senthil Mahal is fully equipped for professional corporate seminars, annual meets, and product launches. We provide modern audio-visual systems, generator power backups, secure high-speed Wi-Fi capability, and a large secure parking area for 150+ cars and multiple executive buses. What dates are you targeting?";
          botOptions = [
            { label: "Check Weekday Availability", action: "check_dates" },
            { label: "Submit Corporate Enquiry", action: "corporate_enquiry" },
          ];
          break;
        case "services":
          botResponse =
            "We offer a full-service premium venue package: Central A/C Auditorium, Grand Decoration Support, Catering Friendly Modern Kitchen, Fully Secure Parking (150+ Cars), Professional Light & Sound, and 2 Deluxe AC Dressing Rooms. What type of celebration are you hosting?";
          botOptions = [
            { label: "Traditional Wedding", action: "wedding_large" },
            { label: "Corporate Events", action: "corporate" },
          ];
          break;
        case "check_dates":
          botResponse =
            "Excellent choice. You can view our visual Availability Calendar on the booking page. Weekends during the wedding seasons book fast. Would you like to open the booking page now?";
          botOptions = [{ label: "Go to Booking Page", action: "go_booking" }];
          break;
        case "calc_budget":
          botResponse =
            "You can use our interactive Budget Calculator tool in the section below! It dynamically splits costs for catering, decoration, venue hire, and rooms. Try it out!";
          break;
        case "request_call":
          botResponse =
            "We would love to help you plan! Our manager will call you at +91 90929 63939. You can also click 'WhatsApp Chat' to instantly connect with us on mobile.";
          botOptions = [{ label: "WhatsApp Manager", action: "whatsapp_now" }];
          break;
        default:
          botResponse =
            "Thank you for sharing. For specific dates, customized themes, and price packages, we recommend directly speaking to our team. We're happy to guide you!";
          botOptions = [
            { label: "WhatsApp Enquiry", action: "whatsapp_now" },
            { label: "Start Over", action: "start_over" },
          ];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "bot",
          text: botResponse,
          options: botOptions,
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleOptionClick = (option: { label: string; action: string }) => {
    // Add user message
    const userMsg: Message = {
      id: messages.length + 1,
      sender: "user",
      text: option.label,
    };

    setMessages((prev) => [...prev, userMsg]);

    // Handle special redirect actions
    if (option.action === "go_booking") {
      window.location.href = "/booking";
      return;
    }
    if (option.action === "whatsapp_now") {
      window.open(
        "https://wa.me/919092963939?text=Hello%20I%20am%20inquiring%20about%20booking%20packages%20at%20Kirthi%20Senthil%20Mahal.",
        "_blank"
      );
      return;
    }
    if (option.action === "start_over") {
      setMessages([
        {
          id: 1,
          sender: "bot",
          text: "Namaste! Welcome to Kirthi Senthil Mahal. I am your AI Event Planning Assistant. How can I help you plan your celebration today?",
          options: [
            { label: "Traditional Wedding (800+ guests)", action: "wedding_large" },
            { label: "Intimate Engagement (300 guests)", action: "engagement" },
            { label: "Corporate Conference (400 guests)", action: "corporate" },
            { label: "View Available Services", action: "services" },
          ],
        },
      ]);
      return;
    }

    respondToUser(option.action, option.label);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal;
    setInputVal("");

    const userMsg: Message = {
      id: messages.length + 1,
      sender: "user",
      text: userText,
    };

    setMessages((prev) => [...prev, userMsg]);
    respondToUser("custom_text", userText);
  };

  return (
    <div className="glassmorphism border border-gold/25 rounded-2xl shadow-xl max-w-lg mx-auto overflow-hidden flex flex-col h-[500px] bg-white">
      {/* Assistant Header */}
      <div className="bg-brown-900 px-6 py-4 flex items-center justify-between border-b border-gold/25">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center border border-gold text-gold">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-white font-bold text-base leading-tight">AI Wedding Assistant</h3>
            <span className="text-[10px] text-gold-300 font-semibold tracking-wider uppercase">Live Venue Assistant (Demo)</span>
          </div>
        </div>
        <Sparkles className="w-5 h-5 text-gold animate-pulse" />
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-ivory/30">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex items-start space-x-2.5 max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 ${
                  msg.sender === "user" 
                    ? "bg-brown-100 border-brown-200 text-brown-850" 
                    : "bg-gold/10 border-gold/25 text-gold-700"
                }`}>
                  {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                
                <div className="flex flex-col space-y-2">
                  <div className={`rounded-2xl px-4 py-2.5 text-xs md:text-sm shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gold text-white"
                      : "bg-white text-brown-900 border border-brown-100"
                  }`}>
                    {msg.text}
                  </div>

                  {/* Suggestion Options (only for bot messages) */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          onClick={() => handleOptionClick(opt)}
                          className="bg-white hover:bg-gold-50 border border-gold/20 text-gold-700 hover:border-gold px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start items-center space-x-2.5"
            >
              <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/25 text-gold-700 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-brown-100 rounded-2xl px-4 py-3 flex space-x-1.5 items-center">
                <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-brown-100 flex items-center space-x-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Ask a question or type details..."
          className="flex-1 border border-brown-200 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-gold"
        />
        <button
          type="submit"
          disabled={!inputVal.trim()}
          className="p-2.5 bg-gold hover:bg-gold-hover disabled:bg-brown-100 text-white disabled:text-brown-300 rounded-xl transition-all cursor-pointer shadow"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
