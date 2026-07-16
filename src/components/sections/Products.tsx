"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

export default function Products() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const products = [
    { title: "Detergent Powder", category: "Fabric Care" },
    { title: "Liquid Detergent", category: "Fabric Care" },
    { title: "Dishwash Gel", category: "Kitchen Care" },
    { title: "Hand Wash", category: "Personal Care" },
    { title: "Toilet Cleaner", category: "Sanitation" },
    { title: "Bathroom Cleaner", category: "Sanitation" },
    { title: "Glass Cleaner", category: "Home Care" },
    { title: "White Phenyl", category: "Floor Care" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".product-header",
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

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-white text-charcoal">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="product-header flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-sans text-brand-orange font-semibold tracking-widest uppercase mb-4 text-sm md:text-base">
              Product Showcase
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-brand-blue">
              What You Will Learn To <br className="hidden md:block"/> Manufacture & Sell
            </h3>
          </div>
          <button className="flex items-center gap-2 font-sans font-semibold text-brand-blue hover:text-brand-orange transition-colors">
            View all 11 Products <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div 
              key={i} 
              className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-offwhite cursor-pointer"
            >
              {/* Product Image */}
              <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700 ease-out">
                <Image 
                  src="/images/product.png"
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="font-sans text-sm text-brand-orange font-medium tracking-wider uppercase mb-1 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  {product.category}
                </p>
                <h4 className="font-serif text-2xl font-bold text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {product.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
