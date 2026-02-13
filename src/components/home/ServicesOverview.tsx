"use client";

import Link from "next/link";
import { Key, UserCheck, BookOpen, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Key,
    title: "Self-Drive",
    description:
      "Freedom to explore at your own pace. Rent any vehicle from our fleet and hit the road with a valid driving license.",
    features: ["GPS Navigation included", "Insurance coverage", "24/7 roadside assistance"],
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: UserCheck,
    title: "Professional Driver",
    description:
      "Sit back and relax while our experienced, English-speaking drivers navigate Sri Lanka's diverse roads with expertise.",
    features: ["English-speaking", "Local road knowledge", "Flexible schedules"],
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: BookOpen,
    title: "Licensed Tour Guide",
    description:
      "Government-licensed guides who bring Sri Lanka's 2,500-year history to life with engaging stories and deep knowledge.",
    features: ["Government licensed", "Multi-lingual", "Cultural expertise"],
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Star,
    title: "Complete Package",
    description:
      "The ultimate experience — driver + guide combo. Perfect for first-time visitors who want to see the best of Sri Lanka.",
    features: ["All-inclusive comfort", "Curated itineraries", "Most popular choice"],
    color: "from-primary to-amber-500",
    popular: true,
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fadeUp">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Our Services
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              How Would You Like to{" "}
              <span className="gradient-text">Travel?</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether you prefer driving yourself or being chauffeured in luxury
              — we tailor the experience to your style.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <ScrollReveal key={service.title} animation="fadeUp" delay={idx * 0.1}>
              <Card
                className={`relative overflow-hidden h-full group hover:-translate-y-2 transition-all duration-500 ${
                  service.popular ? "ring-2 ring-primary shadow-xl" : ""
                }`}
              >
                {service.popular && (
                  <div className="absolute top-0 right-0">
                    <Badge className="rounded-none rounded-bl-lg">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-6 flex flex-col h-full">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-5 flex-grow">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact" className="mt-auto">
                    <Button
                      variant={service.popular ? "default" : "outline"}
                      className="w-full"
                      size="sm"
                    >
                      Inquire Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal animation="fadeUp">
          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="ghost" size="lg" className="group text-primary">
                Learn More About Our Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
