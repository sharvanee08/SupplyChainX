"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "../components/ProtectedPage";
import { apiFetch } from "@/lib/api";

type RecallImpact = {
  Recall_id: number;
  Batch_id: number;
  Batch_no: string;
  Product_id: number;
  Product_name: string;
  Shipment_id: number;
  Retailer_id: number;
  Retailer_name: string;
};

export default function RecallImpact() {
  const [impact, setImpact] = useState<RecallImpact[]>([]);

  useEffect(() => {
    apiFetch("/recall-impact/")
      .then((response) => response.json())
      .then((data) => setImpact(data));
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

        {impact.length === 0 ? (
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
                  <tr key={`${item.Recall_id}-${item.Shipment_id}-${index}`} className="border-b">
                    <td className="p-4 text-gray-700">{item.Recall_id}</td>
                    <td className="p-4 text-gray-700">{item.Batch_no}</td>
                    <td className="p-4 text-gray-700">{item.Product_name}</td>
                    <td className="p-4 text-gray-700">{item.Shipment_id}</td>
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