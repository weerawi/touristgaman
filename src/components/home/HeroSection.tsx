"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/utils";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-title", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
      })
        .from(
          ".hero-subtitle",
          { y: 30, opacity: 0, duration: 0.8 },
          "-=0.6"
        )
        .from(
          ".hero-cta",
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/images/sigiriya.jpg"
      >
        <source src="/images/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Texture/Pattern Overlay (Optional for better text contrast if needed) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          
          {/* Heading */}
          <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
            Explore the <span className="text-primary">Pearl of Asia</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle text-base md:text-lg text-white/90 max-w-xl mx-auto mb-10 leading-relaxed font-light">
            Premium vehicle rentals for your perfect Sri Lankan adventure.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/fleet">
              <Button size="lg" className="px-8 text-base">
                Browse Fleet
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="px-8 text-base bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                Contact Us
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 80L48 74.7C96 69 192 59 288 58.7C384 59 480 69 576 74.7C672 80 768 80 864 74.7C960 69 1056 59 1152 58.7C1248 59 1344 69 1392 74.7L1440 80V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V80Z"
            fill="var(--background)"
          />
        </svg>
      </div>
    </section>
  );
}
