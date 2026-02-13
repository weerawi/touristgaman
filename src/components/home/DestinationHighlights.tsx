"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getFeaturedDestinations } from "@/data/destinations";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function DestinationHighlights() {
  const featured = getFeaturedDestinations();

  return (
    <section className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fadeUp">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Discover Sri Lanka
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Ancient Wonders <span className="gradient-text">Await You</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From 2,500-year-old temples to misty mountains and golden beaches — explore
              destinations that will take your breath away.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.slice(0, 3).map((dest, idx) => (
            <ScrollReveal key={dest.slug} animation="fadeUp" delay={idx * 0.15}>
              <Link href={`/destinations/${dest.slug}`} className="group block">
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <Badge className="mb-3 bg-primary/90">
                      {dest.region.replace("-", " ")}
                    </Badge>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {dest.name}
                    </h3>
                    <p className="text-white/80 text-sm italic mb-3">
                      {dest.tagline}
                    </p>
                    <div className="flex items-center gap-4 text-white/60 text-sm">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {dest.distanceFromColombo}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {dest.suggestedDuration}
                      </span>
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
                    <ArrowRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom row - 2 larger cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {featured.slice(3, 5).map((dest, idx) => (
            <ScrollReveal key={dest.slug} animation="fadeUp" delay={idx * 0.15}>
              <Link href={`/destinations/${dest.slug}`} className="group block">
                <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {dest.name}
                    </h3>
                    <p className="text-white/80 text-sm">{dest.tagline}</p>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal animation="fadeUp">
          <div className="text-center mt-12">
            <Link href="/destinations">
              <Button variant="outline" size="lg" className="group">
                Explore All Destinations
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
