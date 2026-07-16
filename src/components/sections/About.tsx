"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Target, Lightbulb, Users, HandHeart } from "lucide-react";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header
      gsap.fromTo(
        ".about-header",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-header",
            start: "top 80%",
          },
        }
      );

      // Stagger cards
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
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

  const cards = [
    {
      icon: <Target className="w-8 h-8 text-brand-orange" />,
      title: "Our Mission",
      desc: "To empower youth and women through practical skill development, creating self-reliant entrepreneurs across India.",
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-brand-green" />,
      title: "Our Vision",
      desc: "A society where every individual has the practical knowledge and means to start their own low-investment business.",
    },
    {
      icon: <Users className="w-8 h-8 text-brand-blue" />,
      title: "Our Objectives",
      desc: "Providing high-quality manufacturing training, mentorship, and certification to foster grassroots economic growth.",
    },
    {
      icon: <HandHeart className="w-8 h-8 text-amber-500" />,
      title: "Core Values",
      desc: "Transparency, Integrity, Social Impact, and unwavering commitment to community development.",
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-40 bg-white text-charcoal overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="about-header text-center max-w-3xl mx-auto mb-20 md:mb-32">
          <h2 className="font-sans text-brand-orange font-semibold tracking-widest uppercase mb-4 text-sm md:text-base">
            About Kavya Charitable Trust
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 text-brand-blue">
            Building a Foundation of <span className="italic font-light">Self-Reliance</span>
          </h3>
          <p className="font-sans text-lg md:text-xl text-charcoal/70 leading-relaxed">
            Registered under NITI Aayog, 12A, 80G, and CSR, Kavya Charitable Trust has dedicated itself to transforming lives. We bridge the gap between unemployment and entrepreneurship by teaching real-world manufacturing skills for essential household products.
          </p>
        </div>

        {/* Value Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {cards.map((card, i) => (
            <div 
              key={i} 
              className="group relative bg-offwhite p-10 rounded-3xl border border-black/5 hover:border-black/10 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/[0.02] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-8 border border-black/5 group-hover:scale-110 transition-transform duration-500">
                  {card.icon}
                </div>
                <h4 className="font-serif text-2xl font-bold mb-4 text-brand-blue">{card.title}</h4>
                <p className="font-sans text-charcoal/70 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Founder Message */}
        <div className="mt-32 md:mt-48 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-offwhite rounded-3xl overflow-hidden relative">
              {/* Placeholder for Founder Image */}
              <div className="absolute inset-0 bg-charcoal/5 flex items-center justify-center">
                <span className="font-sans text-charcoal/30">Founder Image</span>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl border border-black/5 max-w-xs hidden md:block">
              <p className="font-serif text-xl italic text-brand-blue mb-4">
                "Our goal is not just to teach a skill, but to ignite a sustainable livelihood."
              </p>
              <p className="font-sans font-semibold text-charcoal">— Yogendra Choudhary</p>
            </div>
          </div>
          <div className="about-header">
            <h2 className="font-sans text-brand-green font-semibold tracking-widest uppercase mb-4">Founder's Message</h2>
            <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-8 text-brand-blue">
              Empowering Through Action
            </h3>
            <p className="font-sans text-lg text-charcoal/70 leading-relaxed mb-6">
              When we started Kavya Charitable Trust, the vision was simple: give people the tools they need to build their own futures. In a rapidly changing economy, practical skills in manufacturing daily-use products like detergents and cleaners offer a resilient, low-investment business opportunity.
            </p>
            <p className="font-sans text-lg text-charcoal/70 leading-relaxed">
              We have seen thousands of students, particularly women and youth from rural areas, transform from job-seekers to job-creators. This isn't just about making products; it's about making a difference in the community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
