"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "../components/ProtectedPage";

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

  useEffect(() => {
    Promise.all([
      fetch("http://127.0.0.1:8000/analytics/temperature").then((r) =>
        r.json()
      ),
      fetch("http://127.0.0.1:8000/analytics/humidity").then((r) =>
        r.json()
      ),
    ]).then(([temp, humid]) => {
      setTemperature(temp);
      setHumidity(humid);
    });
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

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            Temperature
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {temperature.map((item) => (
              <div key={item._id} className="rounded-xl bg-white p-6 shadow">
                <h3 className="text-lg font-semibold text-gray-900">
                  Container {item._id}
                </h3>

                <p className="mt-4 text-gray-700">
                  Average: {item.avg_temperature.toFixed(1)}°C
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
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            Humidity
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {humidity.map((item) => (
              <div key={item._id} className="rounded-xl bg-white p-6 shadow">
                <h3 className="text-lg font-semibold text-gray-900">
                  Container {item._id}
                </h3>

                <p className="mt-4 text-gray-700">
                  Average: {item.avg_humidity.toFixed(1)}%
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
        </section>
      </main>
    </ProtectedPage>);
}