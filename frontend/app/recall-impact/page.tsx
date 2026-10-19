
"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "../components/ProtectedPage";
import { apiFetch } from "@/lib/api";

type RecallImpact = {
  Recall_id: number;
  Recall_date?: string;
  Severity?: string;
  Recall_Status?: string;
  Batch_no: string;
  Product_Name: string;
  Shipment_id: number;
  Shipment_no?: string;
  Retailer_id: number;
  Retailer_name: string;
};

export default function RecallImpact() {
  const [impact, setImpact] = useState<RecallImpact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRecallImpact() {
      try {
        const response = await apiFetch("/recall-impact/");

        if (!response.ok) {
          throw new Error(
            `Failed to load recall impact (${response.status}). Please log in again if your session expired.`
          );
        }

        const data: unknown = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response format from the recall-impact API.");
        }

        setImpact(data as RecallImpact[]);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load recall impact."
        );
      } finally {
        setLoading(false);
      }
    }

    loadRecallImpact();
  }, []);

  return (
    <ProtectedPage>
      <main className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Recall Impact
        </h1>

        <p className="mt-2 mb-8 text-gray-700">
          Track shipments and retailers affected by product recalls.
        </p>

        {loading ? (
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-gray-700">Loading recall impact...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-red-600">{error}</p>
          </div>
        ) : impact.length === 0 ? (
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-gray-700">No recall impact records found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow">
            <table className="w-full text-left">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="p-4 text-gray-900">Recall ID</th>
                  <th className="p-4 text-gray-900">Batch</th>
                  <th className="p-4 text-gray-900">Product</th>
                  <th className="p-4 text-gray-900">Shipment</th>
                  <th className="p-4 text-gray-900">Retailer</th>
                </tr>
              </thead>

              <tbody>
                {impact.map((item, index) => (
                  <tr
                    key={`${item.Recall_id}-${item.Shipment_id}-${item.Retailer_id}-${index}`}
                    className="border-b"
                  >
                    <td className="p-4 text-gray-700">{item.Recall_id}</td>
                    <td className="p-4 text-gray-700">{item.Batch_no}</td>
                    <td className="p-4 text-gray-700">{item.Product_Name}</td>
                    <td className="p-4 text-gray-700">
                      {item.Shipment_no ?? item.Shipment_id}
                    </td>
                    <td className="p-4 text-gray-700">{item.Retailer_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </ProtectedPage>
  );
}
