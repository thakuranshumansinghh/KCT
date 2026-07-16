"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-element",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-white text-charcoal" id="contact">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="contact-element text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-sans text-brand-orange font-semibold tracking-widest uppercase mb-4 text-sm md:text-base">
            Get In Touch
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-brand-blue">
            Start Your Journey Today
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="contact-element bg-offwhite p-8 rounded-3xl border border-black/5">
              <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-brand-blue" />
              </div>
              <h4 className="font-serif text-xl font-bold mb-2">Head Office</h4>
              <p className="font-sans text-charcoal/70 leading-relaxed mb-4">
                Ghaziabad, Uttar Pradesh, India
              </p>
              
              <div className="w-full h-px bg-black/5 my-4" />
              
              <h4 className="font-serif text-xl font-bold mb-2">Branch Office</h4>
              <p className="font-sans text-charcoal/70 leading-relaxed">
                Patna, Bihar, India
              </p>
            </div>

            <div className="contact-element bg-brand-blue text-white p-8 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/20 blur-[50px] rounded-full pointer-events-none" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-brand-orange" />
                  </div>
                  <div>
                    <p className="font-sans text-sm text-offwhite/50">Call Us</p>
                    <p className="font-sans font-semibold">+91 XXXXX XXXXX</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <p className="font-sans text-sm text-offwhite/50">Email</p>
                    <p className="font-sans font-semibold">info@kavyatrust.org</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-sans text-sm text-offwhite/50">Office Hours</p>
                    <p className="font-sans font-semibold">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <button className="contact-element w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd5b] text-white py-4 rounded-full font-sans font-semibold transition-colors shadow-lg shadow-[#25D366]/20">
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </button>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="contact-element bg-white p-8 md:p-12 rounded-3xl border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h4 className="font-serif text-2xl font-bold mb-6 text-brand-blue">Send an Inquiry</h4>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-sans text-sm font-medium text-charcoal/70">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-offwhite border border-black/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-sans text-sm font-medium text-charcoal/70">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-offwhite border border-black/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                      placeholder="+91"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-sans text-sm font-medium text-charcoal/70">City/State</label>
                    <input 
                      type="text" 
                      className="w-full bg-offwhite border border-black/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                      placeholder="Your Location"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-sans text-sm font-medium text-charcoal/70">Interested Training</label>
                    <select className="w-full bg-offwhite border border-black/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all appearance-none">
                      <option>10-Day Practical Training</option>
                      <option>Custom Consultation</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-sm font-medium text-charcoal/70">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-offwhite border border-black/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button className="w-full bg-brand-orange hover:bg-orange-600 text-white font-sans font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 group">
                  Submit Application
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
