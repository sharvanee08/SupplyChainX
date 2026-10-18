"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "../components/ProtectedPage";
import { apiFetch } from "@/lib/api";

type Recall = {
  Recall_id: number;
  Batch_id: number;
  Batch_no: string;
  Recall_date: string;
  Reason: string;
  Severity: string;
  Status: string;
  Initiated_by: number;
};

export default function Recalls() {
  const [recalls, setRecalls] = useState<Recall[]>([]);

  useEffect(() => {
    apiFetch("/recalls/")
      .then((response) => response.json())
      .then((data) => setRecalls(data));
  }, []);

  return (
    <ProtectedPage >
      <main className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Recall Management
        </h1>

        <p className="mt-2 mb-8 text-gray-700">
          Monitor product recalls from the supply chain.
        </p>

        {recalls.length === 0 ? (
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-gray-700">No recalls found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow">
            <table className="w-full text-left">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="p-4 text-gray-900">Recall ID</th>
                  <th className="p-4 text-gray-900">Batch</th>
                  <th className="p-4 text-gray-900">Date</th>
                  <th className="p-4 text-gray-900">Reason</th>
                  <th className="p-4 text-gray-900">Severity</th>
                  <th className="p-4 text-gray-900">Status</th>
                </tr>
              </thead>

              <tbody>
                {recalls.map((recall) => (
                  <tr key={recall.Recall_id} className="border-b">
                    <td className="p-4 text-gray-700">{recall.Recall_id}</td>
                    <td className="p-4 text-gray-700">
                      {recall.Batch_no}
                    </td>
                    <td className="p-4 text-gray-700">
                      {recall.Recall_date}
                    </td>
                    <td className="p-4 text-gray-700">
                      {recall.Reason}
                    </td>
                    <td className="p-4 text-gray-700">
                      {recall.Severity}
                    </td>
                    <td className="p-4 text-gray-700">
                      {recall.Status}
                    </td>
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