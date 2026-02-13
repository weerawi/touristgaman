import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, Clock, Route } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { destinations } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Discover Sri Lanka — Destinations | Ceylon Rides",
  description:
    "Explore Sri Lanka's most spectacular destinations — from ancient ruins to pristine beaches. Plan your road trip with Ceylon Rides.",
};

const regionLabels: Record<string, string> = {
  "cultural-triangle": "Cultural Triangle",
  "hill-country": "Hill Country",
  "southern-coast": "Southern Coast",
  "east-coast": "East Coast",
};

const regionDescriptions: Record<string, string> = {
  "cultural-triangle":
    "Explore the UNESCO-rich heartland of Sri Lankan civilization — ancient kingdoms, towering stupas, and rock fortresses.",
  "hill-country":
    "Wind through misty mountains, emerald tea plantations, and charming colonial-era towns.",
  "southern-coast":
    "Sun-kissed beaches, whale watching, historic forts, and laid-back tropical vibes.",
  "east-coast":
    "Crystal-clear waters, untouched beaches, and vibrant cultural heritage.",
};

// Group destinations by region
const grouped = destinations.reduce(
  (acc, dest) => {
    if (!acc[dest.region]) acc[dest.region] = [];
    acc[dest.region].push(dest);
    return acc;
  },
  {} as Record<string, typeof destinations>
);

const regionOrder = ["cultural-triangle", "hill-country", "southern-coast", "east-coast"];

export default function DestinationsPage() {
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
        <div className="absolute inset-0 bg-secondary/75" />
        <div className="relative z-10 text-center px-4">
          <Badge className="mb-3 text-xs">10 Must-Visit Places</Badge>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            Discover <span className="gradient-text">Sri Lanka</span>
          </h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            From ancient kingdoms to tropical paradises — every road leads to wonder.
          </p>
        </div>
      </section>

      {/* Destinations by Region */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {regionOrder.map((regionKey) => {
            const regionDests = grouped[regionKey];
            if (!regionDests) return null;

            return (
              <div key={regionKey} className="mb-20 last:mb-0" data-aos="fade-up">
                <div className="mb-8">
                  <Badge variant="outline" className="mb-3 capitalize">
                    {regionLabels[regionKey]}
                  </Badge>
                  <h2 className="text-3xl font-bold mb-2">{regionLabels[regionKey]}</h2>
                  <p className="text-muted-foreground max-w-2xl">
                    {regionDescriptions[regionKey]}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regionDests.map((dest, idx) => (
                    <Link
                      key={dest.slug}
                      href={`/destinations/${dest.slug}`}
                      className="group"
                      data-aos="fade-up"
                      data-aos-delay={idx * 100}
                    >
                      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                        <div className="relative h-56 overflow-hidden">
                          <Image
                            src={dest.image}
                            alt={dest.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="text-xl font-bold text-white mb-1">{dest.name}</h3>
                            <p className="text-white/80 text-sm">{dest.tagline}</p>
                          </div>
                        </div>
                        <CardContent className="p-4 space-y-3">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {dest.description}
                          </p>
                          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Route className="w-3 h-3" />
                              {dest.distanceFromColombo}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {dest.suggestedDuration}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {regionLabels[dest.region]}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-3xl mx-auto text-center px-4" data-aos="fade-up">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Explore?
          </h2>
          <p className="text-muted-foreground mb-8">
            Let us plan the perfect road trip for you. Choose your destinations and we&apos;ll handle the rest — vehicle, driver, and itinerary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-3 font-medium hover:bg-primary/90 transition-colors"
            >
              Plan My Trip
            </Link>
            <Link
              href="/fleet"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 font-medium hover:bg-muted transition-colors"
            >
              Browse Vehicles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
