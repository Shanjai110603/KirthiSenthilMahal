"use client";

import React, { useState } from "react";
import { Users, Info, Sparkles, Building, Utensils, ParkingCircle } from "lucide-react";

export const CapacityEstimator: React.FC = () => {
  const [guests, setGuests] = useState(600);

  // Math for estimators
  const seatingCapacity = 1000;
  const diningCapacity = 250;
  const parkingCapacity = 150;

  // Seating percentage
  const seatingPercent = Math.min(100, Math.round((guests / seatingCapacity) * 100));
  // Dining batches: e.g. 600 guests / 250 capacity = 2.4 batches (ceiling to 3)
  const diningBatches = Math.ceil(guests / diningCapacity);
  // Estimated cars (approx 1 car per 4-5 guests)
  const estimatedCars = Math.round(guests / 4.5);
  const parkingPercent = Math.min(100, Math.round((estimatedCars / parkingCapacity) * 100));

  const getSizingTier = (guestCount: number) => {
    if (guestCount <= 300) return { label: "Intimate Setup", desc: "Perfect for family gatherings, baby showers, or engagements. Highly spacious cozy layout." };
    if (guestCount <= 700) return { label: "Standard Celebration", desc: "Ideal scale for standard weddings and corporate meets. Clean traffic flows." };
    return { label: "Grand Royal Wedding", desc: "Maximum layout capacity. Epic atmosphere utilizing both lobby foyer and main hall." };
  };

  const layoutTier = getSizingTier(guests);

  return (
    <div className="glassmorphism border border-gold/25 rounded-2xl shadow-xl p-6 md:p-8 bg-white max-w-2xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2.5 bg-gold/15 text-gold-700 rounded-xl border border-gold/20">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-serif text-2xl font-bold tracking-wide text-brown-900">Guest Capacity Estimator</h3>
          <p className="text-xs text-brown-500 font-medium uppercase tracking-wider">Optimize layouts for your crowd size</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Guest Input Slider */}
        <div className="flex flex-col space-y-2 p-4 bg-brown-900/5 rounded-xl border border-brown-100">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-brown-800">Drag to Estimate:</span>
            <span className="text-lg font-bold text-gold-700 font-mono">{guests} Expected Guests</span>
          </div>
          <input
            type="range"
            min="100"
            max="1200"
            step="50"
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value))}
            className="w-full h-1.5 bg-brown-100 rounded-lg appearance-none cursor-pointer accent-gold"
          />
        </div>

        {/* Layout Suitability Card */}
        <div className="border border-gold/30 bg-gold-50/50 rounded-xl p-4 flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-gold shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm text-brown-900">{layoutTier.label}</h4>
            <p className="text-xs text-brown-650 mt-0.5">{layoutTier.desc}</p>
          </div>
        </div>

        {/* Spatial Estimator Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Seating */}
          <div className="border border-brown-100 rounded-xl p-4 bg-white flex flex-col justify-between">
            <div>
              <Building className="w-5 h-5 text-gold mb-2" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-brown-850">Auditorium Seating</h5>
            </div>
            <div className="mt-4">
              <span className="text-2xl font-bold font-serif text-brown-900">{seatingPercent}%</span>
              <p className="text-[10px] text-brown-500 mt-1">Occupancy of our 1000+ seater hall</p>
              <div className="w-full bg-brown-100 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-gold h-full rounded-full" style={{ width: `${seatingPercent}%` }} />
              </div>
            </div>
          </div>

          {/* Dining */}
          <div className="border border-brown-100 rounded-xl p-4 bg-white flex flex-col justify-between">
            <div>
              <Utensils className="w-5 h-5 text-gold mb-2" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-brown-850">Dining Service</h5>
            </div>
            <div className="mt-4">
              <span className="text-2xl font-bold font-serif text-brown-900">{diningBatches} {diningBatches === 1 ? "Batch" : "Batches"}</span>
              <p className="text-[10px] text-brown-500 mt-1">For our 250 capacity dining hall</p>
              <div className="text-[10px] font-bold text-gold-700 mt-2 bg-gold/10 inline-block px-2 py-0.5 rounded">
                Leaf / Buffet format
              </div>
            </div>
          </div>

          {/* Parking */}
          <div className="border border-brown-100 rounded-xl p-4 bg-white flex flex-col justify-between">
            <div>
              <ParkingCircle className="w-5 h-5 text-gold mb-2" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-brown-850">Parking Lot Capacity</h5>
            </div>
            <div className="mt-4">
              <span className="text-2xl font-bold font-serif text-brown-900">{estimatedCars} Cars</span>
              <p className="text-[10px] text-brown-500 mt-1">Required spots of 150+ available</p>
              <div className="w-full bg-brown-100 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-brown-800 h-full rounded-full" style={{ width: `${parkingPercent}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Small Tips */}
        <div className="flex items-center space-x-2 text-[10px] text-brown-500 bg-brown-900/5 p-2.5 rounded-lg border border-brown-50">
          <Info className="w-4 h-4 text-gold shrink-0" />
          <span>Note: 2 A/C deluxe preparation rooms are fully available for all setups, regardless of size.</span>
        </div>
      </div>
    </div>
  );
};
