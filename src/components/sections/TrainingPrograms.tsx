"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Clock, IndianRupee, BookOpen, Award, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function TrainingPrograms() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const programs = [
    { title: "Detergent Powder", category: "Fabric Care" },
    { title: "Liquid Detergent", category: "Fabric Care" },
    { title: "Dishwash Gel", category: "Kitchen Care" },
    { title: "Hand Wash", category: "Personal Care" },
    { title: "Toilet Cleaner", category: "Sanitation" },
    { title: "Bathroom Cleaner", category: "Sanitation" },
    { title: "Glass Cleaner", category: "Home Care" },
    { title: "White Phenyl", category: "Floor Care" },
    { title: "Floor Cleaner", category: "Floor Care" },
    { title: "Liquid Soap", category: "Personal Care" },
    { title: "Cleaning Chemicals", category: "Industrial/Home" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".program-header",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".program-header",
            start: "top 80%",
          },
        }
      );

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-40 bg-brand-blue text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-green/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="program-header flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-sans text-brand-orange font-semibold tracking-widest uppercase mb-4">
              Training Modules
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
              11 High-Demand <br className="hidden md:block"/> Manufacturing Programs
            </h3>
          </div>
          <p className="font-sans text-offwhite/70 max-w-md md:text-right">
            Learn practical, low-investment manufacturing skills that are ready for the market. All covered in our extensive 10-day training program.
          </p>
        </div>

        {/* Global Training Details Bar */}
        <div className="program-header bg-white/5 border border-white/10 rounded-3xl p-8 mb-20 backdrop-blur-sm flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center">
              <Clock className="w-6 h-6 text-brand-orange" />
            </div>
            <div>
              <p className="font-sans text-sm text-offwhite/50 uppercase tracking-wider">Duration</p>
              <p className="font-serif text-xl font-semibold">10 Days Practical</p>
            </div>
          </div>
          <div className="hidden lg:block w-px h-12 bg-white/10" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-green/20 flex items-center justify-center">
              <IndianRupee className="w-6 h-6 text-brand-green" />
            </div>
            <div>
              <p className="font-sans text-sm text-offwhite/50 uppercase tracking-wider">Estimated Setup Investment</p>
              <p className="font-serif text-xl font-semibold">Starting ₹5,000</p>
            </div>
          </div>
          <div className="hidden lg:block w-px h-12 bg-white/10" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="font-sans text-sm text-offwhite/50 uppercase tracking-wider">Recognition</p>
              <p className="font-serif text-xl font-semibold">ISO & Govt Certified</p>
            </div>
          </div>
        </div>

        {/* Programs Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <div 
              key={i} 
              className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors duration-300 flex flex-col"
            >
              <div className="h-48 bg-black/20 relative overflow-hidden">
                {/* Image Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                  <Image 
                    src="/images/training.png" 
                    alt={program.title}
                    fill
                    className="object-cover opacity-80 mix-blend-screen"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 to-transparent" />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 z-10">
                  <span className="font-sans text-xs font-medium text-white/80">{program.category}</span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="font-serif text-xl font-bold mb-4">{program.title}</h4>
                <ul className="space-y-3 flex-1 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-green mt-1 flex-shrink-0" />
                    <span className="font-sans text-sm text-offwhite/70">Raw Material Sourcing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-green mt-1 flex-shrink-0" />
                    <span className="font-sans text-sm text-offwhite/70">Chemical Formulation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-green mt-1 flex-shrink-0" />
                    <span className="font-sans text-sm text-offwhite/70">Packaging & Branding</span>
                  </li>
                </ul>
                <button className="w-full py-3 rounded-lg border border-white/20 text-sm font-sans font-medium hover:bg-white hover:text-brand-blue transition-colors">
                  View Syllabus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
