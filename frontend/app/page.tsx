"use client";

import { useEffect, useState } from "react";

type DashboardData = {
  total_batches: number;
  total_shipments: number;
  total_recalls: number;
  total_retailers: number;
  sensor_temperature_violations: number;
};

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/dashboard/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }
        return response.json();
      })
      .then((result) => setData(result))
      .catch(() => setError("Could not connect to SupplyChainX API"));
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-2 text-4xl font-bold text-gray-900">
        SupplyChainX
      </h1>

      <p className="mb-8 text-gray-600">
        Integrated Supply Chain Logistics & Traceability System
      </p>

      {error && (
        <p className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
          {error}
        </p>
      )}

      {!data && !error && (
        <p className="text-gray-600">Loading dashboard...</p>
      )}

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
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}