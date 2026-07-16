"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is the total duration of the training?",
      a: "The training is an intensive 10-day practical program. You will learn the end-to-end manufacturing process of 11 different products, along with sourcing and marketing strategies."
    },
    {
      q: "How much investment is required to start a business?",
      a: "You can start your manufacturing business with an initial setup cost of around ₹5,000. Our training focuses on low-investment, high-margin household products."
    },
    {
      q: "Do you provide certification?",
      a: "Yes, upon successful completion of the training, you will receive a certificate from Kavya Charitable Trust, which is registered under NITI Aayog."
    },
    {
      q: "Do you help with raw material sourcing?",
      a: "Absolutely. We provide a complete list of verified wholesalers and suppliers for raw materials and packaging, ensuring you get the best market rates."
    },
    {
      q: "Where is the training center located?",
      a: "Our head office is in Ghaziabad, and we have a branch in Patna. Please check our Contact page for exact addresses and directions."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-header",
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

      gsap.fromTo(
        ".faq-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-offwhite text-charcoal">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="faq-header text-center mb-16">
          <h2 className="font-sans text-brand-orange font-semibold tracking-widest uppercase mb-4 text-sm md:text-base">
            Got Questions?
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-brand-blue">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="faq-list space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="faq-item bg-white rounded-2xl border border-black/5 overflow-hidden transition-all duration-300"
            >
              <button 
                onClick={() => toggleAccordion(i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="font-sans font-semibold text-lg text-brand-blue pr-8">{faq.q}</span>
                {openIndex === i ? (
                  <Minus className="w-5 h-5 text-brand-orange flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-brand-green flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-8 overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === i ? "max-h-60 pb-6 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="font-sans text-charcoal/70 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
