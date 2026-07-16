"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state setup
      gsap.set([headlineRef.current, textRef.current, buttonsRef.current], { 
        y: 50, 
        opacity: 0 
      });
      
      gsap.set(statsRef.current?.children || [], { 
        y: 30, 
        opacity: 0 
      });

      // Animate sequence
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to(headlineRef.current, { y: 0, opacity: 1, duration: 1.2, delay: 0.2 })
        .to(textRef.current, { y: 0, opacity: 1, duration: 1 }, "-=0.8")
        .to(buttonsRef.current, { y: 0, opacity: 1, duration: 1 }, "-=0.8")
        .to(statsRef.current?.children || [], { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.1 
        }, "-=0.5");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden bg-brand-blue"
    >
      <div className="absolute inset-0 z-0 opacity-40">
        <Image 
          src="/images/hero.png"
          alt="Manufacturing Workshop"
          fill
          className="object-cover"
          priority
        />
      </div>
      {/* Background Gradient/Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0A2540]/60 via-brand-blue/90 to-brand-blue z-0" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-brand-green/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-brand-orange/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none z-0" />
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mt-12 md:mt-24">
          <h1 
            ref={headlineRef}
            className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-white tracking-tight leading-[1.1] mb-8"
          >
            Empowering Youth Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Skill Development</span>
          </h1>
          
          <p 
            ref={textRef}
            className="font-sans text-xl md:text-2xl text-offwhite/80 max-w-2xl leading-relaxed mb-12"
          >
            Join India's most trusted 10-day practical business training. We provide low-investment pathways for a sustainable future.
          </p>
          
          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center gap-6">
            <Link 
              href="#contact" 
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-brand-orange text-white font-sans font-medium text-lg rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Join Training
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-brand-orange via-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            
            <Link 
              href="#contact" 
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-sans font-medium text-lg rounded-full transition-all hover:bg-white hover:text-brand-blue"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-24 md:mt-32 pt-12 border-t border-white/10"
        >
          <div className="flex flex-col items-center text-center">
            <span className="text-4xl md:text-5xl font-bold font-serif text-white mb-2">10+</span>
            <span className="text-sm md:text-base text-offwhite/60 font-sans uppercase tracking-wider">Days Practical<br/>Training</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-4xl md:text-5xl font-bold font-serif text-brand-orange mb-2">11</span>
            <span className="text-sm md:text-base text-offwhite/60 font-sans uppercase tracking-wider">Products<br/>Taught</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-4xl md:text-5xl font-bold font-serif text-white mb-2">5k+</span>
            <span className="text-sm md:text-base text-offwhite/60 font-sans uppercase tracking-wider">Students<br/>Trained</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-4xl md:text-5xl font-bold font-serif text-brand-green mb-2">Govt.</span>
            <span className="text-sm md:text-base text-offwhite/60 font-sans uppercase tracking-wider">Registered &<br/>Recognized</span>
          </div>
        </div>
      </div>
    </section>
  );
}
