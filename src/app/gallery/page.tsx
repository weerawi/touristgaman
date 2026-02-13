"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/animations/ScrollReveal";

// Placeholder gallery data - will be fetched from API in production
const galleryItems = [
  { id: "1", url: "/images/sigiriya.jpg", caption: "Sigiriya Rock Fortress — Guests on a Cultural Triangle tour", destination: "Sigiriya", type: "photo" as const },
  { id: "2", url: "/images/ella.jpg", caption: "Nine Arches Bridge in Ella — Scenic hill country drive", destination: "Ella", type: "photo" as const },
  { id: "3", url: "/images/kandy.jpg", caption: "Temple of the Tooth, Kandy — Cultural experience", destination: "Kandy", type: "photo" as const },
  { id: "4", url: "/images/yala.jpg", caption: "Yala National Park safari — Leopard spotting", destination: "Yala", type: "photo" as const },
  { id: "5", url: "/images/sigiriya.jpg", caption: "Mirissa Beach — Southern coast cruise", destination: "Mirissa", type: "photo" as const },
  { id: "6", url: "/images/ella.jpg", caption: "Trincomalee beaches — East coast adventure", destination: "Trincomalee", type: "photo" as const },
  { id: "7", url: "/images/kandy.jpg", caption: "Anuradhapura ruins — Ancient city expedition", destination: "Anuradhapura", type: "photo" as const },
  { id: "8", url: "/images/yala.jpg", caption: "Sri Lankan tea plantations — Hill country drive", destination: "Nuwara Eliya", type: "photo" as const },
];

const allDestinations = ["All", ...new Set(galleryItems.map((item) => item.destination))];

export default function GalleryPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems =
    selectedFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.destination === selectedFilter);

  const openLightbox = useCallback((index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  // Manage body scroll lock via effect
  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [lightboxOpen]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[25vh] min-h-[200px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/sigiriya.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-secondary/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            Tour <span className="gradient-text">Gallery</span>
          </h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Photos and memories from our guests&apos; adventures across Sri Lanka
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {allDestinations.map((dest) => (
              <button
                key={dest}
                onClick={() => setSelectedFilter(dest)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  selectedFilter === dest
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-primary/10"
                }`}
              >
                {dest}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredItems.map((item, idx) => (
              <ScrollReveal key={item.id} animation="fadeUp" delay={idx * 0.05}>
                <div
                  className="relative group cursor-pointer break-inside-avoid rounded-xl overflow-hidden"
                  onClick={() => openLightbox(idx)}
                >
                  <div className={`relative ${idx % 3 === 0 ? "h-80" : idx % 3 === 1 ? "h-64" : "h-72"}`}>
                    <Image
                      src={item.url}
                      alt={item.caption}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
                    
                    {/* Overlay Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <Badge className="mb-2 bg-primary/80">{item.destination}</Badge>
                      <p className="text-white text-sm">{item.caption}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10 cursor-pointer"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10 cursor-pointer"
            onClick={prevImage}
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10 cursor-pointer"
            onClick={nextImage}
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div className="max-w-5xl max-h-[85vh] w-full mx-4 relative">
            <Image
              src={filteredItems[currentIndex].url}
              alt={filteredItems[currentIndex].caption}
              width={1200}
              height={800}
              className="object-contain w-full h-full rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
              <Badge className="mb-2">{filteredItems[currentIndex].destination}</Badge>
              <p className="text-white">{filteredItems[currentIndex].caption}</p>
              <p className="text-white/50 text-sm mt-1">
                {currentIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
