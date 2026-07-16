"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Users, Building2, MapPin, TrendingUp } from "lucide-react";

export default function Impact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Counter animation logic
      const counters = gsap.utils.toArray<HTMLElement>(".counter-value");
      
      counters.forEach((counter) => {
        const targetStr = counter.getAttribute("data-target") || "0";
        const target = parseFloat(targetStr.replace(/,/g, ""));
        
        gsap.to(counter, {
          innerHTML: target,
          duration: 2.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 85%",
          },
          onUpdate: function () {
            // Format number with commas
            counter.innerHTML = Math.ceil(Number(this.targets()[0].innerHTML)).toLocaleString();
          },
        });
      });

      // Stagger reveal of impact boxes
      if (countersRef.current) {
        gsap.fromTo(
          countersRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: countersRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    {
      icon: <Users className="w-8 h-8 text-brand-blue" />,
      value: "5000",
      suffix: "+",
      label: "Students Trained",
      color: "bg-brand-blue/5 border-brand-blue/10",
    },
    {
      icon: <Building2 className="w-8 h-8 text-brand-green" />,
      value: "1500",
      suffix: "+",
      label: "Businesses Started",
      color: "bg-brand-green/5 border-brand-green/10",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-brand-orange" />,
      value: "2500",
      suffix: "+",
      label: "Women Empowered",
      color: "bg-brand-orange/5 border-brand-orange/10",
    },
    {
      icon: <MapPin className="w-8 h-8 text-amber-500" />,
      value: "200",
      suffix: "+",
      label: "Villages Covered",
      color: "bg-amber-500/5 border-amber-500/10",
    },
  ];

  return (
    <section id="impact" ref={sectionRef} className="py-24 md:py-32 bg-white text-charcoal border-t border-black/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-sans text-brand-green font-semibold tracking-widest uppercase mb-4 text-sm md:text-base">
            Our Impact
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-brand-blue">
            Measurable Change Across the Nation
          </h3>
          <p className="font-sans text-lg text-charcoal/70">
            Numbers tell a story of dedication, hard work, and the indomitable spirit of our entrepreneurs.
          </p>
        </div>

        <div ref={countersRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className={`flex flex-col items-center justify-center p-12 rounded-3xl border ${stat.color} transition-transform hover:-translate-y-2 duration-300`}
            >
              <div className="mb-6 bg-white p-4 rounded-2xl shadow-sm">
                {stat.icon}
              </div>
              <div className="flex items-baseline mb-2">
                <span 
                  className="counter-value font-serif text-5xl md:text-6xl font-bold text-charcoal"
                  data-target={stat.value}
                >
                  0
                </span>
                <span className="font-serif text-4xl md:text-5xl font-bold text-brand-orange">{stat.suffix}</span>
              </div>
              <p className="font-sans font-medium text-charcoal/60 uppercase tracking-wider text-sm mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
