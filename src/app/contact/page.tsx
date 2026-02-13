"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  Facebook,
  Instagram,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { vehicleCategories, serviceTypes } from "@/data/fleet-defaults";
import { getWhatsAppUrl } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  phone: string;
  customerType: "tourist" | "local";
  vehicleCategory: string;
  serviceType: string;
  pickupLocation: string;
  dropoffLocation: string;
  travelStartDate: string;
  travelEndDate: string;
  passengers: number;
  message: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  customerType: "tourist",
  vehicleCategory: "",
  serviceType: "",
  pickupLocation: "",
  dropoffLocation: "",
  travelStartDate: "",
  travelEndDate: "",
  passengers: 1,
  message: "",
};

export default function ContactPage() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  // Pre-fill from URL params (e.g. from fleet page)
  useEffect(() => {
    const vehicle = searchParams.get("vehicle");
    const category = searchParams.get("category");
    const service = searchParams.get("service");
    const type = searchParams.get("type");

    if (vehicle || category || service || type) {
      setFormData((prev) => ({
        ...prev,
        vehicleCategory: category || prev.vehicleCategory,
        serviceType: service || prev.serviceType,
        customerType: (type as "tourist" | "local") || prev.customerType,
        message: vehicle ? `I'm interested in the ${vehicle}.` : prev.message,
      }));
      // Auto-open modal if coming from fleet page
      setIsInquiryOpen(true);
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setErrorMessage("");

    try {
      const payload = {
        ...formData,
        travelDateFrom: formData.travelStartDate,
        travelDateTo: formData.travelEndDate,
      };
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      setFormStatus("success");
      setFormData(initialFormData);
    } catch (err) {
      setFormStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to send inquiry");
    }
  };

  const closeInquiryModal = () => {
    setIsInquiryOpen(false);
    setFormStatus("idle");
    setErrorMessage("");
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[25vh] min-h-[200px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/kandy.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-secondary/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Ready to explore Sri Lanka? We're here to help
          </p>
        </div>
      </section>

      {/* Contact Section with Map */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left - Contact Information */}
            <ScrollReveal animation="fadeRight">
              <div className="space-y-6">
                {/* Contact Info Card */}
                <Card>
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Phone className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm mb-0.5">Phone</h3>
                          <a
                            href="tel:+94771234567"
                            className="text-sm text-foreground hover:text-primary transition-colors block font-medium"
                          >
                            +94 77 123 4567
                          </a>
                          <p className="text-xs text-muted-foreground">Available 24/7</p>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm mb-0.5">Email</h3>
                          <a
                            href="mailto:info@ceylonrides.lk"
                            className="text-sm text-foreground hover:text-primary transition-colors block font-medium truncate"
                          >
                            info@ceylonrides.lk
                          </a>
                          <p className="text-xs text-muted-foreground">Response within 2h</p>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm mb-0.5">Location</h3>
                          <p className="text-sm text-foreground font-medium">
                            42, Galle Road
                          </p>
                          <p className="text-xs text-muted-foreground">Colombo 03, Sri Lanka</p>
                        </div>
                      </div>

                      {/* Hours */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm mb-0.5">Hours</h3>
                          <p className="text-sm text-foreground font-medium">
                            Mon — Sun
                          </p>
                          <p className="text-xs text-muted-foreground">6:00 AM – 10:00 PM</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* CTA Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => setIsInquiryOpen(true)}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Inquiry
                  </Button>
                  <Button
                    size="lg"
                    variant="default"
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => window.open(getWhatsAppUrl("Hi! I'd like to make a booking."), "_blank")}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            {/* Right - Map */}
            <ScrollReveal animation="fadeLeft">
              <Card className="overflow-hidden h-full">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Find Us on the Map
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-[400px] lg:h-[460px]">
                    <iframe
                      src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798!2d${process.env.NEXT_PUBLIC_MAPS_LNG || "79.8612"}!3d${process.env.NEXT_PUBLIC_MAPS_LAT || "6.9271"}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTUnMzcuNiJOIDc5wrA1MScxMi4yIkU!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ceylon Rides Location"
                    />
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      <Dialog open={isInquiryOpen} onOpenChange={setIsInquiryOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Send an Inquiry</DialogTitle>
            <p className="text-muted-foreground">
              Fill in the details below and we'll get back to you within 2 hours
            </p>
          </DialogHeader>

          {formStatus === "success" ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Inquiry Sent!</h3>
              <p className="text-muted-foreground mb-6">
                We've received your inquiry and will respond within 2 hours. Check your email for confirmation.
              </p>
              <Button onClick={closeInquiryModal}>Close</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              {/* Personal Info */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone / WhatsApp *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="+1 234 567 8900"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerType">I am a</Label>
                  <select
                    id="customerType"
                    name="customerType"
                    value={formData.customerType}
                    onChange={handleChange}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="tourist">Tourist / Foreign Visitor</option>
                    <option value="local">Local (Sri Lankan)</option>
                  </select>
                </div>
              </div>

              <Separator />

              {/* Trip Details */}
              <h3 className="font-semibold text-lg">Trip Details</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vehicleCategory">Vehicle Category</Label>
                  <select
                    id="vehicleCategory"
                    name="vehicleCategory"
                    value={formData.vehicleCategory}
                    onChange={handleChange}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Select a category</option>
                    {vehicleCategories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.icon} {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceType">Service Type</Label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Select a service</option>
                    {serviceTypes.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.icon} {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pickupLocation">Pickup Location</Label>
                  <Input
                    id="pickupLocation"
                    name="pickupLocation"
                    placeholder="e.g. Colombo Airport (CMB)"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dropoffLocation">Drop-off Location</Label>
                  <Input
                    id="dropoffLocation"
                    name="dropoffLocation"
                    placeholder="e.g. Galle Fort"
                    value={formData.dropoffLocation}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="travelStartDate">Start Date</Label>
                  <Input
                    id="travelStartDate"
                    name="travelStartDate"
                    type="date"
                    value={formData.travelStartDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="travelEndDate">End Date</Label>
                  <Input
                    id="travelEndDate"
                    name="travelEndDate"
                    type="date"
                    value={formData.travelEndDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passengers">Passengers</Label>
                  <Input
                    id="passengers"
                    name="passengers"
                    type="number"
                    min={1}
                    max={50}
                    value={formData.passengers}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Additional Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your trip plans, preferred destinations, special requirements..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              {formStatus === "error" && (
                <div className="flex items-center gap-2 text-red-500 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1"
                  disabled={formStatus === "submitting"}
                >
                  {formStatus === "submitting" ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" /> Send Inquiry
                    </span>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="whatsapp"
                  size="lg"
                  onClick={() => {
                    const msg = `Hi! I'd like to book a ${formData.vehicleCategory || "vehicle"}. Dates: ${formData.travelStartDate || "TBD"} to ${formData.travelEndDate || "TBD"}. Passengers: ${formData.passengers}.`;
                    window.open(getWhatsAppUrl(msg), "_blank");
                  }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Instead
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
