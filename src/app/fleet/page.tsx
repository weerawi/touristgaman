"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Fuel, Settings2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { defaultVehicles, vehicleCategories } from "@/data/fleet-defaults";
import { formatCurrency } from "@/lib/utils";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function FleetPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filterVehicles = (customerType: "tourist" | "local" | "both") => {
    let vehicles = defaultVehicles.filter(
      (v) => v.customerType === customerType || v.customerType === "both"
    );
    if (selectedCategory !== "all") {
      vehicles = vehicles.filter((v) => v.category === selectedCategory);
    }
    return vehicles;
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[25vh] min-h-[200px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/vehicle.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-secondary/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            Our <span className="gradient-text">Fleet</span>
          </h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Choose from our wide range of well-maintained vehicles for every type of journey
          </p>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <ScrollReveal animation="fadeUp">
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-primary/10"
                }`}
              >
                All Vehicles
              </button>
              {vehicleCategories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    selectedCategory === cat.value
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted text-muted-foreground hover:bg-primary/10"
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Tabs */}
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
                {filterVehicles("tourist").map((vehicle, idx) => (
                  <ScrollReveal key={vehicle.name} animation="fadeUp" delay={idx * 0.1}>
                    <VehicleCard vehicle={vehicle} />
                  </ScrollReveal>
                ))}
              </div>
              {filterVehicles("tourist").length === 0 && (
                <p className="text-center text-muted-foreground py-12">
                  No vehicles found in this category. Try selecting a different filter.
                </p>
              )}
            </TabsContent>

            <TabsContent value="local">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filterVehicles("local").map((vehicle, idx) => (
                  <ScrollReveal key={vehicle.name} animation="fadeUp" delay={idx * 0.1}>
                    <VehicleCard vehicle={vehicle} />
                  </ScrollReveal>
                ))}
              </div>
              {filterVehicles("local").length === 0 && (
                <p className="text-center text-muted-foreground py-12">
                  No vehicles found in this category. Try selecting a different filter.
                </p>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}

function VehicleCard({ vehicle }: { vehicle: (typeof defaultVehicles)[0] }) {
  const categoryInfo = vehicleCategories.find((c) => c.value === vehicle.category);

  return (
    <Card className="overflow-hidden group hover:-translate-y-2 transition-all duration-500">
      <div className="relative h-56 overflow-hidden">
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
        <div className="absolute top-3 right-3">
          {vehicle.available ? (
            <Badge variant="success">Available</Badge>
          ) : (
            <Badge variant="warning">Booked</Badge>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <p className="text-white text-2xl font-bold">
            {formatCurrency(vehicle.pricePerDay)}
            <span className="text-white/60 text-sm font-normal">/day</span>
          </p>
        </div>
      </div>

      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2">{vehicle.name}</h3>
        <p className="text-muted-foreground text-sm mb-4">{vehicle.description}</p>

        {/* Specs */}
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

        {/* Features */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {vehicle.features.slice(0, 4).map((f) => (
            <div key={f} className="flex items-center gap-1.5 text-xs text-foreground">
              <Check className="w-3 h-3 text-primary" />
              {f}
            </div>
          ))}
        </div>

        <Link href={`/contact?vehicle=${encodeURIComponent(vehicle.name)}&category=${vehicle.category}`}>
          <Button className="w-full">Inquire About This Vehicle</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
