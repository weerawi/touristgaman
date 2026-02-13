"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, Eye, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Inquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  customerType: string;
  vehicleCategory: string;
  serviceType: string;
  pickupLocation: string;
  dropoffLocation: string;
  travelStartDate: string;
  travelEndDate: string;
  passengers: number;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    fetch("/api/inquiry")
      .then((r) => r.json())
      .then((data) => {
        setInquiries(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/inquiry/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      setInquiries((prev) =>
        prev.map((inq) => (inq._id === id ? { ...inq, status } : inq))
      );

      if (selectedInquiry?._id === id) {
        setSelectedInquiry((prev) => (prev ? { ...prev, status } : null));
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-blue-100 text-blue-700";
      case "contacted": return "bg-yellow-100 text-yellow-700";
      case "confirmed": return "bg-green-100 text-green-700";
      case "completed": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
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
      <div>
        <h1 className="text-2xl font-bold">Inquiries</h1>
        <p className="text-muted-foreground">
          {inquiries.length} total inquiries
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-1 space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto">
          {inquiries.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No inquiries yet
              </CardContent>
            </Card>
          ) : (
            inquiries.map((inq) => (
              <Card
                key={inq._id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedInquiry?._id === inq._id ? "border-primary" : ""
                }`}
                onClick={() => setSelectedInquiry(inq)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium">{inq.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${statusColor(inq.status)}`}>
                      {inq.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{inq.vehicleCategory || "General inquiry"}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-2">
          {selectedInquiry ? (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{selectedInquiry.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Submitted {new Date(selectedInquiry.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <Badge className={statusColor(selectedInquiry.status)}>
                    {selectedInquiry.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Contact */}
                <div className="flex flex-wrap gap-4">
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Mail className="w-4 h-4" /> {selectedInquiry.email}
                  </a>
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Phone className="w-4 h-4" /> {selectedInquiry.phone}
                  </a>
                </div>

                <Separator />

                {/* Trip Details */}
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Customer Type</span>
                    <p className="font-medium capitalize">{selectedInquiry.customerType}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Vehicle Category</span>
                    <p className="font-medium">{selectedInquiry.vehicleCategory || "—"}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Service Type</span>
                    <p className="font-medium">{selectedInquiry.serviceType || "—"}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Passengers</span>
                    <p className="font-medium">{selectedInquiry.passengers}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Pickup</span>
                    <p className="font-medium">{selectedInquiry.pickupLocation || "—"}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Drop-off</span>
                    <p className="font-medium">{selectedInquiry.dropoffLocation || "—"}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Start Date</span>
                    <p className="font-medium">
                      {selectedInquiry.travelStartDate
                        ? new Date(selectedInquiry.travelStartDate).toLocaleDateString()
                        : "—"}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">End Date</span>
                    <p className="font-medium">
                      {selectedInquiry.travelEndDate
                        ? new Date(selectedInquiry.travelEndDate).toLocaleDateString()
                        : "—"}
                    </p>
                  </div>
                </div>

                {selectedInquiry.message && (
                  <>
                    <Separator />
                    <div>
                      <span className="text-sm text-muted-foreground">Message</span>
                      <p className="mt-1 text-sm bg-muted p-3 rounded-lg">
                        {selectedInquiry.message}
                      </p>
                    </div>
                  </>
                )}

                <Separator />

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(selectedInquiry._id, "contacted")}
                  >
                    <Eye className="w-4 h-4 mr-1" /> Mark Contacted
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(selectedInquiry._id, "confirmed")}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" /> Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(selectedInquiry._id, "completed")}
                  >
                    <Clock className="w-4 h-4 mr-1" /> Complete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center text-muted-foreground">
                Select an inquiry from the list to view details
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
