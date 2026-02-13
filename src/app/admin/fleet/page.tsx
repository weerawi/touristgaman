"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Car } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Vehicle {
  _id: string;
  name: string;
  category: string;
  customerType: string;
  image: string;
  pricePerDay: number;
  currency: string;
  seats: number;
  transmission: string;
  fuelType: string;
  isAvailable: boolean;
}

export default function AdminFleetPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/fleet")
      .then((r) => r.json())
      .then((data) => {
        setVehicles(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const seedDatabase = async () => {
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        // Refresh
        const fleetRes = await fetch("/api/fleet");
        const fleetData = await fleetRes.json();
        setVehicles(fleetData.data || []);
        alert(`Seeded ${data.data.length} vehicles!`);
      } else {
        alert(data.error || "Seed failed");
      }
    } catch {
      alert("Failed to seed database");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Fleet Management</h1>
          <p className="text-muted-foreground">{vehicles.length} vehicles</p>
        </div>
        <div className="flex gap-3">
          {vehicles.length === 0 && (
            <Button variant="outline" onClick={seedDatabase}>
              <Plus className="w-4 h-4 mr-2" />
              Seed Default Vehicles
            </Button>
          )}
        </div>
      </div>

      {vehicles.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Car className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No Vehicles Yet</h3>
            <p className="text-muted-foreground mb-4">
              Click &quot;Seed Default Vehicles&quot; to add the starter fleet, or add vehicles manually.
            </p>
            <Button onClick={seedDatabase}>
              <Plus className="w-4 h-4 mr-2" />
              Seed Default Vehicles
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map((vehicle) => (
            <Card key={vehicle._id} className="overflow-hidden">
              <div className="relative h-40">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-2 right-2">
                  <Badge
                    className={
                      vehicle.isAvailable
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }
                  >
                    {vehicle.isAvailable ? "Available" : "Unavailable"}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold">{vehicle.name}</h3>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline" className="text-xs">
                    {vehicle.category}
                  </Badge>
                  <Badge variant="outline" className="text-xs capitalize">
                    {vehicle.customerType}
                  </Badge>
                </div>
                <div className="flex justify-between items-center mt-3 text-sm text-muted-foreground">
                  <span>
                    {vehicle.currency} {vehicle.pricePerDay}/day
                  </span>
                  <span>{vehicle.seats} seats</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
