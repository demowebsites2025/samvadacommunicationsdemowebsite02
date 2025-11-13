import { Button } from "@/components/ui/button";
import { Check, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export const ModernHero = () => {
  return (
    <section className="min-h-screen bg-white relative overflow-hidden pt-20">
      {/* Background decorative curves */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute top-20 left-0 w-96 h-96 text-purple-100" viewBox="0 0 400 400" fill="currentColor">
          <path d="M0,100 Q200,0 400,100 L400,0 L0,0 Z" opacity="0.3"/>
        </svg>
        <svg className="absolute bottom-20 right-0 w-96 h-96 text-purple-100" viewBox="0 0 400 400" fill="currentColor">
          <path d="M0,300 Q200,400 400,300 L400,400 L0,400 Z" opacity="0.3"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Top Tagline */}
            <div className="text-purple-600 text-sm font-medium">
              50% discount on early purchase
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-6xl font-bold text-black leading-tight">
              Work With Our Full Time{" "}
              <span className="bg-purple-600 text-white px-4 py-2 rounded-2xl inline-block">
                Experts
              </span>
            </h1>

            {/* Sub-text */}
            <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
              Work with our full-time experts who turn ideas into impact. Backed by deep industry 
              knowledge and a passion for perfection, we ensure every project is delivered with 
              precision, professionalism, and excellence you can trust.
            </p>

            {/* Badge + CTA + Contact Card */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 max-w-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">The best agency solution 2022</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Phone className="w-4 h-4 text-purple-600" />
                </div>
                <span className="text-sm font-medium">+91 7619394676</span>
              </div>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="relative">
            <div className="relative">
              {/* Main image with curved mask */}
              <div className="w-full h-96 bg-gradient-to-br from-purple-100 to-purple-200 rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="/placeholder.svg" 
                  alt="Team working together" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Experience badge */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-600 rounded-full flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">2+</div>
                  <div className="text-xs text-purple-100">Years of Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};