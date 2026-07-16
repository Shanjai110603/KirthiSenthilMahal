"use client";

import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Share2, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ImageItem {
  src: string;
  alt: string;
  category: string;
}

interface LightboxProps {
  isOpen: boolean;
  images: ImageItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const currentImage = images[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Prevent scrolling while lightbox is active
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, currentIndex]);

  if (!isOpen || !currentImage) return null;

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + images.length) % images.length;
    onNavigate(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % images.length;
    onNavigate(nextIdx);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-md">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/80 to-transparent z-10">
          <div className="text-white">
            <p className="text-xs uppercase tracking-widest text-gold font-bold">
              {currentImage.category}
            </p>
            <p className="text-sm font-semibold truncate max-w-[200px] md:max-w-md font-serif text-white/90">
              {currentImage.alt}
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-xs text-white/50 font-semibold font-mono">
              {currentIndex + 1} / {images.length}
            </span>
            <button
              onClick={onClose}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-all cursor-pointer"
              title="Close Gallery (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="relative flex-1 flex items-center justify-center px-4 md:px-12">
          {/* Navigation - Left */}
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-all cursor-pointer z-10"
            title="Previous (Left Arrow)"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image */}
          <motion.div
            key={currentImage.src}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="max-w-full max-h-[75vh] md:max-h-[80vh] flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-w-full max-h-[75vh] md:max-h-[80vh] object-contain rounded-lg border border-white/10 shadow-2xl"
            />
          </motion.div>

          {/* Navigation - Right */}
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-all cursor-pointer z-10"
            title="Next (Right Arrow)"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Details Bar */}
        <div className="px-6 py-6 text-center bg-gradient-to-t from-black/80 to-transparent text-white/40 text-xs">
          <p className="flex items-center justify-center space-x-1.5 font-medium">
            <ZoomIn className="w-3.5 h-3.5 text-gold/60" />
            <span>Kirthi Senthil Mahal Showcase Demo</span>
          </p>
        </div>
      </div>
    </AnimatePresence>
  );
};
