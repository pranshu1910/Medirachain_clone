"use client";

import React, { useState } from "react";
import FeaturesSection from "../components/FeatureSection";
import DashboardSection from "../components/DashboardSection";
import TestimonialsSection from "../components/TestimonialsSection";
import MedicalImagingPreview from "../components/MedicalImagingPreview";
import Documents from "../components/Documents";

const features = [
  {
    icon: "ChatBubbleBottomCenterTextIcon",
    title: "Virtual Consultations",
    description:
      "Connect with healthcare professionals from the comfort of your home with secure video calls.",
  },
  {
    icon: "ClipboardDocumentCheckIcon",
    title: "Intelligent Symptom Checker",
    description:
      "Our AI-powered symptom checker helps identify potential issues and recommends appropriate care.",
  },
  {
    icon: "DocumentChartBarIcon",
    title: "Personalized Health Insights",
    description:
      "Get customized insights and recommendations based on your unique health profile and history.",
  },
];

export default function Home() {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;
    setLoading(true);
    setResult("");
    setTimeout(() => {
      setResult(
        "Based on the symptoms you described, please consult a healthcare professional. This is not a medical diagnosis. Possible causes could include fatigue, dehydration, or mild infection. Do not rely solely on this information."
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <>
      {/* SPLIT-SCREEN STATIC HERO WITH SVG DIAGRAM */}
      <div className="min-h-screen flex items-center bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left column – symptom checker (unchanged) */}
            <div className="fade-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-4">
                Your AI‑powered{" "}
                <span className="text-primary-600">medical assistant</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                Describe your symptoms below. Our AI provides preliminary guidance – always consult a real doctor.
              </p>

              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  How are you feeling?
                </h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <textarea
                      rows="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                      placeholder="e.g., I have a headache, fatigue, and a mild fever for two days..."
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-lg transition duration-200 disabled:opacity-50"
                  >
                    {loading ? "Analyzing..." : "Get AI Assessment"}
                  </button>
                </form>

                {loading && (
                  <div className="mt-4">
                    <div className="skeleton h-20 w-full rounded-lg"></div>
                  </div>
                )}

                {result && !loading && (
                  <div className="mt-4 p-3 bg-blue-50 border-l-4 border-primary-500 rounded-lg text-sm">
                    <p className="text-gray-800">{result}</p>
                    <p className="text-xs text-gray-500 mt-2 italic">
                      ⚠️ Not a medical diagnosis. Always consult a professional.
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2 justify-start">
                  <span className="trust-badge">🔒 HIPAA</span>
                  <span className="trust-badge">⚕️ Certified</span>
                  <span className="trust-badge">🤖 Gemini AI</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN – CUSTOM SVG DIAGRAM (no image, no cropping) */}
            <div className="hidden md:block fade-up">
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary-50 to-teal-50 p-8">
                <svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                  <defs>
                    <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0D9488" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                    <linearGradient id="dnaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#14B8A6" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  <circle cx="250" cy="200" r="160" fill="white" opacity="0.6" />

                  {/* Medical cross */}
                  <rect x="230" y="130" width="40" height="80" rx="8" fill="url(#brainGrad)" filter="url(#glow)" opacity="0.9" />
                  <rect x="190" y="170" width="120" height="40" rx="8" fill="url(#brainGrad)" filter="url(#glow)" opacity="0.9" />

                  {/* DNA helix left */}
                  <path d="M120 100 C130 140, 110 180, 120 220 C130 260, 110 300, 120 320" stroke="url(#dnaGrad)" strokeWidth="4" fill="none" strokeLinecap="round" />
                  <path d="M150 100 C140 140, 160 180, 150 220 C140 260, 160 300, 150 320" stroke="url(#dnaGrad)" strokeWidth="4" fill="none" strokeLinecap="round" />
                  <circle cx="120" cy="110" r="5" fill="#14B8A6" />
                  <circle cx="150" cy="150" r="5" fill="#14B8A6" />
                  <circle cx="120" cy="190" r="5" fill="#14B8A6" />
                  <circle cx="150" cy="230" r="5" fill="#14B8A6" />
                  <circle cx="120" cy="270" r="5" fill="#14B8A6" />
                  <circle cx="150" cy="310" r="5" fill="#14B8A6" />

                  {/* Neural network right */}
                  <circle cx="380" cy="140" r="12" fill="#3B82F6" filter="url(#glow)" />
                  <circle cx="420" cy="190" r="8" fill="#0D9488" />
                  <circle cx="370" cy="240" r="10" fill="#3B82F6" />
                  <circle cx="430" cy="280" r="12" fill="#0D9488" filter="url(#glow)" />
                  <circle cx="390" cy="330" r="8" fill="#6366F1" />

                  <line x1="380" y1="140" x2="420" y2="190" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4" />
                  <line x1="420" y1="190" x2="370" y2="240" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4" />
                  <line x1="370" y1="240" x2="430" y2="280" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4" />
                  <line x1="430" y1="280" x2="390" y2="330" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4" />

                  <rect x="340" y="100" width="80" height="30" rx="15" fill="#0D9488" opacity="0.9" />
                  <text x="380" y="120" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">AI</text>

                  <text x="100" y="360" textAnchor="middle" fill="#64748B" fontSize="12">DNA</text>
                  <text x="250" y="370" textAnchor="middle" fill="#0D9488" fontSize="24" fontWeight="bold">+</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider"></div>

      <div className="fade-up">
        <FeaturesSection
          title="Why Choose BioMarin"
          subtitle="Our platform combines AI technology with medical expertise to deliver comprehensive healthcare solutions."
          features={features}
        />
      </div>
      <div className="fade-up">
        <MedicalImagingPreview />
      </div>
      <div className="fade-up">
        <DashboardSection />
      </div>
      <div className="fade-up">
        <TestimonialsSection />
      </div>
      <div className="fade-up">
        <Documents />
      </div>
    </>
  );
}