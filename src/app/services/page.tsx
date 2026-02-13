import type { Metadata } from "next";
import Link from "next/link";
import {
  Key,
  UserCheck,
  BookOpen,
  Star,
  Shield,
  Clock,
  Phone,
  CheckCircle2,
  Car,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Self-drive, professional drivers, licensed guides, and complete tour packages. Choose how you want to explore Sri Lanka.",
};

const services = [
  {
    id: "self-drive",
    icon: Key,
    title: "Vehicle Only (Self-Drive)",
    subtitle: "Freedom to explore at your own pace",
    description:
      "Rent any vehicle from our fleet and drive yourself across Sri Lanka. Perfect for experienced drivers who prefer independence and spontaneity.",
    color: "from-blue-500 to-blue-600",
    includes: [
      "Well-maintained vehicle of your choice",
      "Full insurance coverage",
      "GPS navigation system",
      "24/7 roadside assistance",
      "Unlimited mileage",
      "Airport pickup/return option",
    ],
    requirements: [
      "Valid driving license (International Driving Permit for tourists)",
      "Minimum age: 21 years",
      "Security deposit required",
    ],
    pricing: "From LKR 4,500/day",
  },
  {
    id: "with-driver",
    icon: UserCheck,
    title: "With Professional Driver",
    subtitle: "Relax while we handle the roads",
    description:
      "Our experienced, English-speaking drivers know every road, every shortcut, and every scenic route in Sri Lanka. Sit back, relax, and enjoy the views.",
    color: "from-emerald-500 to-emerald-600",
    includes: [
      "Professional, uniformed driver",
      "English-speaking (other languages available)",
      "Vehicle with fuel",
      "Full insurance coverage",
      "Flexible schedule — you decide when to stop",
      "Driver accommodation & meals included",
      "Airport transfers included",
    ],
    requirements: [
      "Minimum 2-day booking recommended",
      "Advance booking required",
    ],
    pricing: "From LKR 8,000/day (vehicle + driver)",
  },
  {
    id: "with-guide",
    icon: BookOpen,
    title: "With Licensed Tour Guide",
    subtitle: "Unlock the stories behind every monument",
    description:
      "Our government-licensed tour guides bring 2,500 years of Sri Lankan history to life. Perfect for cultural enthusiasts and first-time visitors who want deep insights.",
    color: "from-purple-500 to-purple-600",
    includes: [
      "Government-licensed tour guide",
      "In-depth historical & cultural commentary",
      "Multi-lingual options available",
      "Customized itinerary planning",
      "Skip-the-line access at popular sites",
      "Hidden gems & local recommendations",
    ],
    requirements: [
      "Guide to be paired with driver service",
      "Advance booking required (minimum 3 days notice)",
    ],
    pricing: "Guide fee: From LKR 5,000/day (added to vehicle + driver cost)",
  },
  {
    id: "complete",
    icon: Star,
    title: "Driver + Guide Combo",
    subtitle: "The ultimate worry-free experience",
    description:
      "The complete package for the ultimate Sri Lankan experience. Your professional driver handles the roads while your licensed guide handles the stories. Simply enjoy.",
    color: "from-primary to-amber-500",
    popular: true,
    includes: [
      "Premium vehicle of your choice",
      "Professional driver",
      "Licensed tour guide",
      "Customized day-by-day itinerary",
      "All entrance fees planning assistance",
      "Restaurant & accommodation recommendations",
      "Airport transfers",
      "24/7 trip coordination support",
    ],
    requirements: ["Minimum 3-day booking recommended", "Advance booking required"],
    pricing: "From LKR 15,000/day (all-inclusive)",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[25vh] min-h-[200px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/yala.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-secondary/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Choose exactly how you want to explore Sri Lanka
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((service, idx) => (
            <div
              key={service.id}
              id={service.id}
              className="scroll-mt-24"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <Card
                className={`overflow-hidden ${
                  service.popular ? "ring-2 ring-primary shadow-2xl" : ""
                }`}
              >
                {service.popular && (
                  <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-semibold">
                    ⭐ Most Popular Choice for Tourists
                  </div>
                )}
                <CardContent className="p-8 md:p-10">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Left */}
                    <div className="flex-1">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg`}
                      >
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                        {service.title}
                      </h2>
                      <p className="text-primary font-medium mb-4">
                        {service.subtitle}
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="bg-muted rounded-xl p-4 inline-block">
                        <p className="text-sm text-muted-foreground">
                          Starting from
                        </p>
                        <p className="text-xl font-bold text-foreground">
                          {service.pricing}
                        </p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        What&apos;s Included
                      </h4>
                      <ul className="space-y-2 mb-6">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-foreground"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      {service.requirements.length > 0 && (
                        <>
                          <h4 className="font-semibold text-foreground mb-3">
                            Requirements
                          </h4>
                          <ul className="space-y-2 mb-6">
                            {service.requirements.map((req) => (
                              <li
                                key={req}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                              >
                                <Shield className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      <div className="flex gap-3">
                        <Link href="/contact" className="flex-1">
                          <Button className="w-full">Inquire Now</Button>
                        </Link>
                        <a href={getWhatsAppUrl(`Hi! I'm interested in your ${service.title} service.`)} target="_blank" rel="noopener noreferrer">
                          <Button variant="whatsapp" size="icon" className="w-11 h-11">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                            </svg>
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose <span className="gradient-text">Ceylon Rides?</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Fully Insured", desc: "Comprehensive insurance on every vehicle" },
              { icon: Clock, title: "24/7 Support", desc: "Round-the-clock assistance during your trip" },
              { icon: Car, title: "Well Maintained", desc: "Regular servicing and thorough cleaning" },
              { icon: Phone, title: "Instant Response", desc: "Quick reply via WhatsApp within 1 hour" },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-6 bg-card rounded-2xl border border-border"
                data-aos="fade-up"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
