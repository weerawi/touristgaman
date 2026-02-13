"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Fuel, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { defaultVehicles, vehicleCategories } from "@/data/fleet-defaults";
import { formatCurrency } from "@/lib/utils";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function FleetPreview() {
  const touristVehicles = defaultVehicles
    .filter((v) => v.customerType === "tourist" || v.customerType === "both")
    .slice(0, 3);
  const localVehicles = defaultVehicles
    .filter((v) => v.customerType === "local" || v.customerType === "both")
    .slice(0, 3);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fadeUp">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Our Fleet
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Choose Your <span className="gradient-text">Perfect Ride</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From compact city cars to rugged 4x4s — we have the right vehicle
              for every journey across Sri Lanka.
            </p>
          </div>
        </ScrollReveal>

        <Tabs defaultValue="tourist" className="w-full">
          <div className="flex justify-center mb-10">
            <TabsList className="bg-muted p-1.5">
              <TabsTrigger value="tourist" className="px-8">
                🌍 For Tourists
              </TabsTrigger>
              <TabsTrigger value="local" className="px-8">
                🏠 For Locals
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="tourist">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {touristVehicles.map((vehicle, idx) => (
                <ScrollReveal key={vehicle.name} animation="fadeUp" delay={idx * 0.15}>
                  <VehiclePreviewCard vehicle={vehicle} />
                </ScrollReveal>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="local">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {localVehicles.map((vehicle, idx) => (
                <ScrollReveal key={vehicle.name} animation="fadeUp" delay={idx * 0.15}>
                  <VehiclePreviewCard vehicle={vehicle} />
                </ScrollReveal>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <ScrollReveal animation="fadeUp">
          <div className="text-center mt-12">
            <Link href="/fleet">
              <Button variant="outline" size="lg" className="group">
                View All Vehicles
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function VehiclePreviewCard({ vehicle }: { vehicle: (typeof defaultVehicles)[0] }) {
  const categoryInfo = vehicleCategories.find((c) => c.value === vehicle.category);

  return (
    <Card className="overflow-hidden group hover:-translate-y-2 transition-all duration-500">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={vehicle.images[0] || "/placeholder.jpg"}
          alt={vehicle.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <Badge className="backdrop-blur-sm">
            {categoryInfo?.icon} {categoryInfo?.label}
          </Badge>
        </div>
        <div className="absolute bottom-3 right-3">
          <div className="bg-secondary/90 backdrop-blur-sm text-white text-sm font-bold px-3 py-1.5 rounded-lg">
            {formatCurrency(vehicle.pricePerDay)}
            <span className="text-white/60 font-normal">/day</span>
          </div>
        </div>
      </div>

      <CardContent className="p-5">
        <h3 className="text-lg font-bold text-foreground mb-2">{vehicle.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {vehicle.description}
        </p>

        {/* Quick Specs */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" /> {vehicle.seats} seats
          </span>
          <span className="flex items-center gap-1">
            <Settings2 className="w-4 h-4" /> {vehicle.transmission}
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="w-4 h-4" /> {vehicle.fuelType}
          </span>
        </div>

        <Link href="/contact">
          <Button className="w-full" size="sm">
            Inquire Now
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
