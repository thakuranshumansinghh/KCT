"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: "Ramesh Kumar",
      role: "Liquid Detergent Manufacturer",
      location: "Patna, Bihar",
      text: "Before Kavya Charitable Trust, I was struggling to find a job. The 10-day practical training taught me how to make and sell liquid detergent. Today, I supply to 50 local shops and earn a steady income for my family.",
    },
    {
      name: "Sunita Devi",
      role: "Phenyl Business Owner",
      location: "Ghaziabad, UP",
      text: "The low investment aspect was exactly what I needed. I started with just ₹5,000. The trainers were patient and explained the chemical formulation perfectly. Now my whole village buys cleaning products from me.",
    },
    {
      name: "Vikash Singh",
      role: "Multi-Product Entrepreneur",
      location: "Ranchi, Jharkhand",
      text: "I attended the training skeptical about what I could learn in 10 days. I was blown away by the hands-on practical sessions. I now manufacture glass cleaner, toilet cleaner, and dishwash gel under my own brand.",
    },
    {
      name: "Anjali Sharma",
      role: "Hand Wash Manufacturer",
      location: "Lucknow, UP",
      text: "Empowerment isn't just a word here; it's a reality. The support even after the training helped me secure my raw materials at the best prices. Kavya Charitable Trust truly changed my life.",
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".test-header",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      if (carouselRef.current) {
        gsap.fromTo(
          carouselRef.current.children,
          { x: 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: carouselRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-brand-blue text-white overflow-hidden relative">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="test-header flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-sans text-brand-orange font-semibold tracking-widest uppercase mb-4 text-sm md:text-base">
              Success Stories
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-white">
              Hear From Our <br className="hidden md:block"/> Successful Entrepreneurs
            </h3>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-blue transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={scrollRight}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-blue transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={carouselRef} 
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 -mx-6 px-6 md:mx-0 md:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((test, i) => (
            <div 
              key={i} 
              className="min-w-[85vw] md:min-w-[400px] snap-center bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl flex flex-col"
            >
              <div className="flex justify-between items-start mb-8">
                <Quote className="w-10 h-10 text-brand-orange/40" />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>
              <p className="font-sans text-lg text-offwhite/90 leading-relaxed mb-8 flex-1">
                "{test.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/30 border border-brand-green/50 flex items-center justify-center font-serif text-xl font-bold text-brand-green">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-white">{test.name}</h4>
                  <p className="font-sans text-sm text-offwhite/60">{test.role} • {test.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
