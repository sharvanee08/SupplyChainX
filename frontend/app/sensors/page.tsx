
"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "../components/ProtectedPage";
import { apiFetch } from "@/lib/api";

type TemperatureData = {
  _id: number;
  avg_temperature: number;
  max_temperature: number;
  min_temperature: number;
};

type HumidityData = {
  _id: number;
  avg_humidity: number;
  max_humidity: number;
  min_humidity: number;
};

export default function SensorAnalytics() {
  const [temperature, setTemperature] = useState<TemperatureData[]>([]);
  const [humidity, setHumidity] = useState<HumidityData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const [tempResponse, humidResponse] = await Promise.all([
          apiFetch("/analytics/temperature"),
          apiFetch("/analytics/humidity"),
        ]);

        if (!tempResponse.ok || !humidResponse.ok) {
          const status = !tempResponse.ok
            ? tempResponse.status
            : humidResponse.status;

          if (status === 401) {
            throw new Error("Session expired. Please log in again.");
          }

          if (status === 403) {
            throw new Error(
              "Your role does not have permission to view sensor analytics."
            );
          }

          throw new Error(`Failed to load analytics (HTTP ${status}).`);
        }

        const [tempData, humidData]: [unknown, unknown] =
          await Promise.all([
            tempResponse.json(),
            humidResponse.json(),
          ]);

        if (!Array.isArray(tempData) || !Array.isArray(humidData)) {
          throw new Error(
            "Unexpected API response format. Please check the backend analytics endpoints."
          );
        }

        setTemperature(tempData as TemperatureData[]);
        setHumidity(humidData as HumidityData[]);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load sensor analytics."
        );
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, []);

  return (
    <ProtectedPage>
      <main className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Sensor Analytics
        </h1>

        <p className="mt-2 mb-8 text-gray-700">
          MongoDB sensor data analysis by container
        </p>

        {loading ? (
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-gray-700">Loading sensor analytics...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-red-600">{error}</p>
          </div>
        ) : (
          <>
            <section className="mb-10">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                Temperature
              </h2>

              {temperature.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-700 shadow">
                  No temperature data available.
                </p>
              ) : (
                <div className="grid gap-6 md:grid-cols-3">
                  {temperature.map((item) => (
                    <div
                      key={item._id}
                      className="rounded-xl bg-white p-6 shadow"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        Container {item._id}
                      </h3>
                      <p className="mt-4 text-gray-700">
                        Average: {Number(item.avg_temperature).toFixed(1)}°C
                      </p>
                      <p className="text-gray-700">
                        Maximum: {item.max_temperature}°C
                      </p>
                      <p className="text-gray-700">
                        Minimum: {item.min_temperature}°C
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                Humidity
              </h2>

              {humidity.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-700 shadow">
                  No humidity data available.
                </p>
              ) : (
                <div className="grid gap-6 md:grid-cols-3">
                  {humidity.map((item) => (
                    <div
                      key={item._id}
                      className="rounded-xl bg-white p-6 shadow"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">
                        Container {item._id}
                      </h3>
                      <p className="mt-4 text-gray-700">
                        Average: {Number(item.avg_humidity).toFixed(1)}%
                      </p>
                      <p className="text-gray-700">
                        Maximum: {item.max_humidity}%
                      </p>
                      <p className="text-gray-700">
                        Minimum: {item.min_humidity}%
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </ProtectedPage>
  );
}
