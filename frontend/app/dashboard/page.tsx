"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "../components/ProtectedPage";
import { apiFetch } from "@/lib/api";

type DashboardData = {
  total_batches: number;
  total_shipments: number;
  total_recalls: number;
  total_retailers: number;
  sensor_temperature_violations: number;
};

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    apiFetch("/dashboard/")
      .then((response) => response.json())
      .then((result) => setData(result))
      .catch((error) => console.error("Dashboard fetch failed:", error));
  }, []);

  return (
    <ProtectedPage>
      <main className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-gray-900">
          SupplyChainX Dashboard
        </h1>

        <p className="mt-2 mb-8 text-gray-700">
          Supply chain overview and real-time analytics
        </p>

        {data && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            <Card title="Total Batches" value={data.total_batches} />
            <Card title="Total Shipments" value={data.total_shipments} />
            <Card title="Total Recalls" value={data.total_recalls} />
            <Card title="Total Retailers" value={data.total_retailers} />
            <Card
              title="Temperature Violations"
              value={data.sensor_temperature_violations}
            />
          </div>
        )}
      </main>
    </ProtectedPage>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="text-gray-700">{title}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
