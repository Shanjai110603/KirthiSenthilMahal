"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Info } from "lucide-react";
import { motion } from "framer-motion";

interface AvailabilityCalendarProps {
  onSelectDate?: (date: Date) => void;
}

type DateStatus = "available" | "limited" | "booked";

interface DayData {
  day: number;
  status: DateStatus;
  notes?: string;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({ onSelectDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // August 2026 for demo consistency
  const [hoveredDay, setHoveredDay] = useState<DayData | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Static demo data for availability in August 2026
  const getDaysInMonth = (year: number, month: number): DayData[] => {
    // 31 days in August
    const days: DayData[] = [];
    for (let i = 1; i <= 31; i++) {
      let status: DateStatus = "available";
      let notes = "Available for booking";
      
      // Let's make weekends mostly booked or limited for weddings
      const dayOfWeek = new Date(year, month, i).getDay(); // 0 is Sunday, 6 is Saturday
      
      if (i === 2 || i === 9 || i === 15 || i === 16 || i === 23 || i === 30) {
        status = "booked";
        notes = "Reserved for Grand Wedding Ceremony";
      } else if (i === 8 || i === 22 || i === 29) {
        status = "limited";
        notes = "Morning Reception Reserved • Evening Slot Available";
      } else if (i === 14) {
        status = "limited";
        notes = "Corporate Seminar Reserved • Afternoon Slot Available";
      }
      
      days.push({ day: i, status, notes });
    }
    return days;
  };

  const daysData = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());

  // August 1, 2026 starts on Saturday (which is index 6)
  const firstDayIndex = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  const handleDayClick = (dayData: DayData) => {
    if (dayData.status === "booked") return;
    setSelectedDay(dayData.day);
    if (onSelectDate) {
      const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayData.day);
      onSelectDate(selected);
    }
  };

  const getStatusColor = (status: DateStatus) => {
    switch (status) {
      case "available":
        return "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/25 border-emerald-500/20";
      case "limited":
        return "bg-amber-500/10 text-amber-700 hover:bg-amber-500/25 border-amber-500/20";
      case "booked":
        return "bg-rose-500/10 text-rose-500 border-rose-500/15 cursor-not-allowed opacity-60";
    }
  };

  return (
    <div className="glassmorphism rounded-2xl p-6 border border-gold/20 shadow-lg max-w-md mx-auto">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-serif text-xl font-bold tracking-wide text-brown-900 flex items-center">
          <CalendarIcon className="w-5 h-5 text-gold mr-2" />
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        <div className="flex space-x-1">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-brown-50 rounded-full text-brown-800 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-brown-50 rounded-full text-brown-800 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-brown-400 uppercase tracking-widest mb-2">
        <span>Sun</span>
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {/* Empty cells for preceding month */}
        {Array.from({ length: firstDayIndex }).map((_, idx) => (
          <div key={`empty-${idx}`} className="aspect-square" />
        ))}

        {/* Month Days */}
        {daysData.map((dayData) => {
          const isSelected = selectedDay === dayData.day;
          return (
            <div
              key={`day-${dayData.day}`}
              className="relative aspect-square"
              onMouseEnter={() => setHoveredDay(dayData)}
              onMouseLeave={() => setHoveredDay(null)}
            >
              <button
                onClick={() => handleDayClick(dayData)}
                className={`w-full h-full rounded-lg border text-xs font-bold transition-all flex flex-col items-center justify-center ${getStatusColor(
                  dayData.status
                )} ${isSelected ? "ring-2 ring-gold scale-105 shadow-md bg-gold-100" : ""}`}
              >
                <span>{dayData.day}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1 ${
                    dayData.status === "available"
                      ? "bg-emerald-500"
                      : dayData.status === "limited"
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive Tooltip showing booking status detail */}
      <div className="mt-6 min-h-[50px] p-3 bg-brown-900/5 border border-brown-100 rounded-lg flex items-start space-x-2">
        <Info className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
        <div className="text-xs">
          {hoveredDay ? (
            <>
              <p className="font-bold text-brown-900">
                {hoveredDay.day} {months[currentDate.getMonth()]}:{" "}
                <span className="capitalize">{hoveredDay.status}</span>
              </p>
              <p className="text-brown-600 mt-0.5">{hoveredDay.notes}</p>
            </>
          ) : selectedDay ? (
            <>
              <p className="font-bold text-brown-900">
                Selected: {selectedDay} {months[currentDate.getMonth()]}
              </p>
              <p className="text-gold-700 font-medium">Selected date pre-filled in Enquiry Form below.</p>
            </>
          ) : (
            <p className="text-brown-500 italic">Hover over dates to check specific details or click to select.</p>
          )}
        </div>
      </div>

      {/* Color Indicators Legend */}
      <div className="mt-4 flex items-center justify-between text-[10px] text-brown-500 px-1">
        <span className="flex items-center">
          <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500/40 mr-1.5" />
          Available
        </span>
        <span className="flex items-center">
          <span className="w-2.5 h-2.5 rounded bg-amber-500/20 border border-amber-500/40 mr-1.5" />
          Limited Slots
        </span>
        <span className="flex items-center">
          <span className="w-2.5 h-2.5 rounded bg-rose-500/20 border border-rose-500/40 mr-1.5" />
          Fully Reserved
        </span>
      </div>
    </div>
  );
};
