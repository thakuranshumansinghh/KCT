"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Mock images array
  const images = [
    { id: 1, aspect: "aspect-[4/3]" },
    { id: 2, aspect: "aspect-[3/4]" },
    { id: 3, aspect: "aspect-square" },
    { id: 4, aspect: "aspect-[4/5]" },
    { id: 5, aspect: "aspect-[16/9]" },
    { id: 6, aspect: "aspect-[3/4]" },
    { id: 7, aspect: "aspect-square" },
    { id: 8, aspect: "aspect-[4/3]" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-header",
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

      if (galleryRef.current) {
        gsap.fromTo(
          ".gallery-item",
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: galleryRef.current,
              start: "top 70%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-24 md:py-32 bg-offwhite text-charcoal">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="gallery-header flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-sans text-brand-orange font-semibold tracking-widest uppercase mb-4 text-sm md:text-base">
              Gallery & Events
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-brand-blue">
              Moments of Impact
            </h3>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-full bg-brand-blue text-white font-sans text-sm hover:bg-brand-blue/90 transition-colors">All</button>
            <button className="px-6 py-2 rounded-full border border-black/10 font-sans text-sm hover:border-black/20 transition-colors">Training</button>
            <button className="px-6 py-2 rounded-full border border-black/10 font-sans text-sm hover:border-black/20 transition-colors">Workshops</button>
          </div>
        </div>

        {/* CSS Columns Masonry */}
        <div ref={galleryRef} className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {images.map((img, i) => (
            <div 
              key={i} 
              className={`gallery-item relative w-full ${img.aspect} bg-charcoal/5 rounded-2xl overflow-hidden group cursor-pointer break-inside-avoid`}
              onClick={() => setSelectedImage(img.id)}
            >
              {/* Placeholder image */}
              <div className="absolute inset-0 flex items-center justify-center text-charcoal/20">
                <Image 
                  src={img.id % 2 === 0 ? "/images/training.png" : "/images/hero.png"}
                  alt={`Gallery Image ${img.id}`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-brand-blue/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <ZoomIn className="w-8 h-8 text-white scale-50 group-hover:scale-100 transition-transform duration-500 ease-out" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <button 
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="w-full max-w-5xl aspect-video bg-white/10 rounded-2xl flex items-center justify-center relative overflow-hidden">
             <Image 
                src={selectedImage % 2 === 0 ? "/images/training.png" : "/images/hero.png"}
                alt={`Full Screen Image ${selectedImage}`}
                fill
                className="object-contain"
             />
          </div>
        </div>
      )}
    </section>
  );
}
