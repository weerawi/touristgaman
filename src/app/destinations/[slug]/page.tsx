import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  MapPin,
  Clock,
  Route,
  Sun,
  Car,
  ArrowLeft,
  MessageCircle,
  CheckCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { getWhatsAppUrl } from "@/lib/utils";

// Generate static params for all destination slugs
export async function generateStaticParams() {
  return destinations.map((dest) => ({ slug: dest.slug }));
}

// Dynamic metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destination Not Found" };

  return {
    title: `${dest.name} — ${dest.tagline} | Ceylon Rides`,
    description: dest.description,
    openGraph: {
      title: `${dest.name} — ${dest.tagline}`,
      description: dest.description,
      images: [{ url: dest.image, width: 1200, height: 630, alt: dest.name }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);

  if (!dest) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end overflow-hidden">
        <Image
          src={dest.image}
          alt={dest.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Destinations
          </Link>
          <Badge className="mb-3">{dest.region.replace("-", " ").replace(/\b\w/g, (l: string) => l.toUpperCase())}</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-3">{dest.name}</h1>
          <p className="text-xl text-white/80 max-w-2xl">{dest.tagline}</p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-secondary text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-6 sm:gap-10 text-sm">
            <span className="flex items-center gap-2">
              <Route className="w-4 h-4 text-primary" />
              {dest.distanceFromColombo}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              {dest.suggestedDuration}
            </span>
            <span className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-primary" />
              {dest.bestTimeToVisit}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              {dest.region.replace("-", " ").replace(/\b\w/g, (l: string) => l.toUpperCase())}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none mb-10">
                <p className="text-lg text-muted-foreground leading-relaxed">{dest.description}</p>
                <Separator className="my-6" />
                {dest.longDescription.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Photo Gallery */}
              {dest.images.length > 1 && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Photo Gallery</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {dest.images.map((img, i) => (
                      <div
                        key={i}
                        className="relative h-48 sm:h-56 rounded-xl overflow-hidden"
                      >
                        <Image
                          src={img}
                          alt={`${dest.name} - Photo ${i + 1}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {dest.highlights.map((highlight, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* CTA Card */}
              <Card className="sticky top-24 border-primary/20">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-bold">Visit {dest.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Book a vehicle with Ceylon Rides and explore {dest.name} in comfort. We&apos;ll
                    handle the driving so you can enjoy the journey.
                  </p>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Car className="w-4 h-4" />
                      <span>
                        Suggested: {dest.suggestedVehicles.join(", ").toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Route className="w-4 h-4" />
                      <span>From Colombo: {dest.distanceFromColombo}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Stay: {dest.suggestedDuration}</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <Link href={`/contact?message=I'd like to visit ${dest.name}`} className="block">
                      <Button className="w-full">
                        Book This Trip
                      </Button>
                    </Link>
                    <Button
                      variant="whatsapp"
                      className="w-full"
                      onClick={() =>
                        window.open(
                          getWhatsAppUrl(
                            `Hi! I'd like to plan a trip to ${dest.name}. Can you help?`
                          ),
                          "_blank"
                        )
                      }
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Ask on WhatsApp
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Other Destinations */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-4">More Destinations</h3>
                  <div className="space-y-3">
                    {destinations
                      .filter((d) => d.slug !== dest.slug)
                      .slice(0, 4)
                      .map((d) => (
                        <Link
                          key={d.slug}
                          href={`/destinations/${d.slug}`}
                          className="flex items-center gap-3 group"
                        >
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                            <Image
                              src={d.image}
                              alt={d.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-medium group-hover:text-primary transition-colors">
                              {d.name}
                            </p>
                            <p className="text-xs text-muted-foreground">{d.tagline}</p>
                          </div>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
