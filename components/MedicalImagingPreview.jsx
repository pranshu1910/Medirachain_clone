"use client";

import React, { useState, useEffect } from "react";

export default function MedicalImagingPreview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // 4 high‑quality medical imaging / AI analysis images
  const slides = [
    {
      url: "https://images.pexels.com/photos/7089018/pexels-photo-7089018.jpeg",
    },
    {
      url: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg",
    },
    {
      url: "https://images.pexels.com/photos/7089019/pexels-photo-7089019.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    },
    {
      url: "https://images.pexels.com/photos/7089017/pexels-photo-7089017.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    },
  ];

  // Autoplay every 5 seconds
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 10000); // resume autoplay after 10s
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 10000);
  };

  return (
    <section className="py-16 bg-gray-50" id="medical-imaging">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            AI‑Powered Medical Imaging
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our deep learning models analyze medical images with radiology‑grade precision.
          </p>
        </div>

        {/* Slideshow container */}
        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="relative h-80 md:h-96">
            <img
              src={slides[currentIndex].url}
              alt={slides[currentIndex].title}
              className="w-full h-full object-cover transition-all duration-500"
            />
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-bold">{slides[currentIndex].title}</h3>
              <p className="text-sm opacity-90">{slides[currentIndex].description}</p>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-sm transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-sm transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsPlaying(false);
                  setTimeout(() => setIsPlaying(true), 10000);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex ? "bg-white w-4" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Optional: thumbnails or stats */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
          </span>
        </div>
      </div>
    </section>
  );
}