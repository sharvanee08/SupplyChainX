
"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "../components/ProtectedPage";
import { apiFetch } from "@/lib/api";

type DashboardData = {
  total_batches: number;
  total_shipments: number;
  total_ports: number;
  total_containers: number;
};

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const endpoints = [
          "/shipments",
          "/batches",
          "/ports",
          "/containers",
        ];

        const responses = await Promise.all(
          endpoints.map((endpoint) => apiFetch(endpoint))
        );

        for (const response of responses) {
          if (!response.ok) {
            throw new Error(`API request failed (${response.status})`);
          }
        }

        const [shipments, batches, ports, containers] =
          await Promise.all(responses.map((response) => response.json()));

        setData({
          total_shipments: shipments.length,
          total_batches: batches.length,
          total_ports: ports.length,
          total_containers: containers.length,
        });
      } catch (err) {
        console.error("Dashboard fetch failed:", err);
        setError(
          err instanceof Error ? err.message : "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <ProtectedPage>
      <main className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-gray-900">
          SupplyChainX Dashboard
        </h1>

        <p className="mt-2 mb-8 text-gray-700">
          Supply chain overview
        </p>

        {loading && <p className="text-gray-700">Loading dashboard...</p>}

        {error && (
          <p role="alert" className="mb-6 text-red-600">
            {error}
          </p>
        )}

        {data && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card title="Total Shipments" value={data.total_shipments} />
            <Card title="Total Batches" value={data.total_batches} />
            <Card title="Total Ports" value={data.total_ports} />
            <Card title="Total Containers" value={data.total_containers} />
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
