"use client";

import React, { useState, useEffect } from "react";
import { Calculator, Sparkles, AlertCircle, Calendar } from "lucide-react";
import Link from "next/link";

type PackageTier = "standard" | "premium" | "luxury";

export const BudgetCalculator: React.FC = () => {
  const [guests, setGuests] = useState(500);
  const [packageTier, setPackageTier] = useState<PackageTier>("premium");
  const [cateringSelected, setCateringSelected] = useState(true);
  const [decorSelected, setDecorSelected] = useState(true);
  
  const [breakdown, setBreakdown] = useState({
    venueRent: 0,
    catering: 0,
    decor: 0,
    rooms: 0,
    total: 0,
  });

  useEffect(() => {
    // Dynamic calculations for demo purposes
    let venueBase = 120000; // Base rental
    let plateCost = 0;
    let baseDecor = 0;
    let roomCost = 15000; // Deluxe suite package

    if (packageTier === "standard") {
      plateCost = 250;
      baseDecor = 60000;
      venueBase = 90000;
    } else if (packageTier === "premium") {
      plateCost = 450;
      baseDecor = 130000;
      venueBase = 120000;
    } else {
      plateCost = 750;
      baseDecor = 250000;
      venueBase = 180000;
      roomCost = 30000;
    }

    const venueRent = venueBase;
    const catering = cateringSelected ? guests * plateCost : 0;
    const decor = decorSelected ? baseDecor : 0;
    const rooms = roomCost; // Standard luxury suites allocation
    const total = venueRent + catering + decor + rooms;

    setBreakdown({ venueRent, catering, decor, rooms, total });
  }, [guests, packageTier, cateringSelected, decorSelected]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="glassmorphism border border-gold/25 rounded-2xl shadow-xl p-6 md:p-8 bg-white max-w-2xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2.5 bg-gold/15 text-gold-700 rounded-xl border border-gold/20">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-serif text-2xl font-bold tracking-wide text-brown-900">Event Budget Estimator</h3>
          <p className="text-xs text-brown-500 font-medium uppercase tracking-wider">Plan and allocate your resources</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Controls Column */}
        <div className="space-y-5">
          {/* Guest Count Slider */}
          <div className="flex flex-col space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-brown-850">Expected Guests</label>
              <span className="text-sm font-bold text-gold-700 font-mono">{guests} Guests</span>
            </div>
            <input
              type="range"
              min="100"
              max="1200"
              step="50"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
              className="w-full h-1 bg-brown-100 rounded-lg appearance-none cursor-pointer accent-gold"
            />
            <div className="flex justify-between text-[10px] text-brown-400 font-semibold font-mono">
              <span>100</span>
              <span>600</span>
              <span>1200 (Max)</span>
            </div>
          </div>

          {/* Package Selection */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-brown-850">Service Luxury Tier</label>
            <div className="grid grid-cols-3 gap-2">
              {(["standard", "premium", "luxury"] as PackageTier[]).map((tier) => (
                <button
                  key={tier}
                  onClick={() => setPackageTier(tier)}
                  className={`py-2 px-1 rounded-xl border text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    packageTier === tier
                      ? "bg-gold text-white border-gold shadow-sm"
                      : "bg-white border-brown-200 text-brown-700 hover:bg-gold-50"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          {/* Additional Service Checklist */}
          <div className="flex flex-col space-y-2 pt-2 border-t border-brown-100">
            <label className="text-xs font-bold uppercase tracking-wider text-brown-850">Include Services</label>
            <div className="space-y-2">
              <label className="flex items-center text-xs font-semibold text-brown-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cateringSelected}
                  onChange={(e) => setCateringSelected(e.target.checked)}
                  className="rounded border-brown-300 text-gold focus:ring-gold mr-2.5 h-4 w-4 accent-gold"
                />
                <span>Catering Service (South Indian Leaf Service)</span>
              </label>
              
              <label className="flex items-center text-xs font-semibold text-brown-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={decorSelected}
                  onChange={(e) => setDecorSelected(e.target.checked)}
                  className="rounded border-brown-300 text-gold focus:ring-gold mr-2.5 h-4 w-4 accent-gold"
                />
                <span>Stage Decoration & Ambient Lighting</span>
              </label>
            </div>
          </div>
        </div>

        {/* Results / Breakdown Column */}
        <div className="bg-brown-900/5 border border-brown-100 rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-brown-900 text-base border-b border-brown-100 pb-2 flex items-center">
              <Sparkles className="w-4 h-4 text-gold mr-1.5" />
              Estimated Costs
            </h4>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center text-brown-600 font-semibold">
                <span>Hall Rental (A/C, stage, backup):</span>
                <span className="font-mono text-brown-800">{formatCurrency(breakdown.venueRent)}</span>
              </div>
              <div className="flex justify-between items-center text-brown-600 font-semibold">
                <span>Catering Setup ({guests} plates):</span>
                <span className="font-mono text-brown-800">{formatCurrency(breakdown.catering)}</span>
              </div>
              <div className="flex justify-between items-center text-brown-600 font-semibold">
                <span>Floral & Lighting Decor:</span>
                <span className="font-mono text-brown-800">{formatCurrency(breakdown.decor)}</span>
              </div>
              <div className="flex justify-between items-center text-brown-600 font-semibold">
                <span>Complimentary Deluxe Rooms:</span>
                <span className="font-mono text-emerald-600 uppercase font-bold tracking-wider">Free (Included)</span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t-2 border-dashed border-brown-200">
            <div className="flex justify-between items-end mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brown-900">Total Estimate</span>
              <span className="text-xl font-bold font-serif text-gold-700 leading-none">{formatCurrency(breakdown.total)}</span>
            </div>
            
            <Link href="/booking">
              <button className="w-full py-3 bg-gold hover:bg-gold-hover text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-md transition-colors cursor-pointer flex items-center justify-center space-x-1.5">
                <Calendar className="w-4 h-4" />
                <span>Request Custom Quote</span>
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Calculator Disclaimer info */}
      <div className="mt-6 flex items-start space-x-2 bg-amber-500/5 border border-amber-500/10 rounded-lg p-3 text-[10px] text-brown-500">
        <AlertCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Note:</strong> This budget estimator provides placeholder approximations for demo illustration. Actual pricing depends on seasonal peak Muhurtham dates, customizations, and outside vendor preferences.
        </p>
      </div>
    </div>
  );
};
