"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ShieldCheck, FileText, CheckCircle, Landmark, Briefcase } from "lucide-react";

export default function Verification() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".verify-header",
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

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 85%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const verifications = [
    { name: "NITI Aayog Registered", icon: <Landmark className="w-6 h-6" /> },
    { name: "CSR Registered", icon: <Briefcase className="w-6 h-6" /> },
    { name: "12A Certified", icon: <ShieldCheck className="w-6 h-6" /> },
    { name: "80G Tax Exempt", icon: <FileText className="w-6 h-6" /> },
    { name: "PAN Verified", icon: <CheckCircle className="w-6 h-6" /> },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-offwhite text-charcoal border-t border-black/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="verify-header text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-brand-blue font-semibold tracking-widest uppercase mb-4 text-sm md:text-base flex items-center justify-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-green" />
            100% Verified & Trustworthy
          </h2>
          <h3 className="font-serif text-3xl md:text-4xl font-bold leading-tight text-charcoal">
            A Recognized NGO Committed to Transparency
          </h3>
        </div>

        <div ref={cardsRef} className="flex flex-wrap justify-center gap-4 md:gap-6">
          {verifications.map((item, i) => (
            <div 
              key={i} 
              className="flex items-center gap-3 bg-white px-6 py-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/5 hover:border-brand-green/30 hover:shadow-[0_8px_30px_rgb(13,59,46,0.08)] transition-all cursor-default"
            >
              <div className="text-brand-green">{item.icon}</div>
              <span className="font-sans font-semibold text-charcoal">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
