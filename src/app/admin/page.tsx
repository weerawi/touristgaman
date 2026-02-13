"use client";

import { useEffect, useState } from "react";
import { Car, Mail, Eye, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Stats {
  totalInquiries: number;
  totalVehicles: number;
  pendingInquiries: number;
  todayInquiries: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalInquiries: 0,
    totalVehicles: 0,
    pendingInquiries: 0,
    todayInquiries: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState<
    Array<{
      _id: string;
      name: string;
      email: string;
      vehicleCategory: string;
      status: string;
      createdAt: string;
    }>
  >([]);

  useEffect(() => {
    // Fetch stats
    Promise.all([
      fetch("/api/inquiry").then((r) => r.json()),
      fetch("/api/fleet").then((r) => r.json()),
    ])
      .then(([inquiryData, fleetData]) => {
        const inquiries = inquiryData.data || [];
        const vehicles = fleetData.data || [];

        const today = new Date().toDateString();
        setStats({
          totalInquiries: inquiries.length,
          totalVehicles: vehicles.length,
          pendingInquiries: inquiries.filter(
            (i: { status: string }) => i.status === "new"
          ).length,
          todayInquiries: inquiries.filter(
            (i: { createdAt: string }) =>
              new Date(i.createdAt).toDateString() === today
          ).length,
        });

        setRecentInquiries(inquiries.slice(0, 5));
      })
      .catch(console.error);
  }, []);

  const statCards = [
    {
      label: "Total Inquiries",
      value: stats.totalInquiries,
      icon: Mail,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Pending",
      value: stats.pendingInquiries,
      icon: Eye,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      label: "Today",
      value: stats.todayInquiries,
      icon: TrendingUp,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      label: "Vehicles",
      value: stats.totalVehicles,
      icon: Car,
      color: "text-primary",
      bg: "bg-primary/10",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to Ceylon Rides admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Inquiries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Inquiries</CardTitle>
        </CardHeader>
        <CardContent>
          {recentInquiries.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No inquiries yet. They&apos;ll appear here when customers submit the contact form.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Category</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInquiries.map((inq) => (
                    <tr key={inq._id} className="border-b last:border-0">
                      <td className="py-3 px-2 font-medium">{inq.name}</td>
                      <td className="py-3 px-2 text-muted-foreground">{inq.email}</td>
                      <td className="py-3 px-2">{inq.vehicleCategory || "—"}</td>
                      <td className="py-3 px-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            inq.status === "new"
                              ? "bg-blue-100 text-blue-700"
                              : inq.status === "contacted"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {inq.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground">
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
