"use client";

import { FormEvent, useEffect, useState } from "react";

interface Shipment {
  Shipment_id: number;
  Shipment_no: string;
  Shipment_date: string;
  Ship_name: string;
  Voyage_no: string;
  Status: string;
  Origin_port_id: number;
  Destination_port_id: number;
}

interface Batch {
  Batch_id: number;
  Batch_no: string;
  Production_date: string;
  Quantity: number;
  Unit: string;
  Status: string;
  Product_id: number;
}

interface Port {
  Port_id: number;
  Port_code: string;
  Port_name: string;
  Location: string;
  City: string;
  Country: string;
}

interface Container {
  Container_id: number;
  Container_no: string;
  Shipment_id: number;
  Type: string;
  Size: string;
  Capacity: number;
  Status: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [ports, setPorts] = useState<Port[]>([]);
  const [containers, setContainers] = useState<Container[]>([]);

  const [loading, setLoading] = useState(false);
  const [shipmentLoading, setShipmentLoading] = useState(false);
  const [batchLoading, setBatchLoading] = useState(false);
  const [portLoading, setPortLoading] = useState(false);
  const [containerLoading, setContainerLoading] = useState(false);

  const [error, setError] = useState("");
  const [shipmentError, setShipmentError] = useState("");
  const [batchError, setBatchError] = useState("");
  const [portError, setPortError] = useState("");
  const [containerError, setContainerError] = useState("");

  // =========================================================
  // CHECK FOR EXISTING LOGIN
  // =========================================================

  useEffect(() => {
    const savedToken = localStorage.getItem("supplychainx_token");
    const savedUser = localStorage.getItem("supplychainx_user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // =========================================================
  // LOGIN
  // =========================================================

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        return;
      }

      localStorage.setItem("supplychainx_token", data.token);
      localStorage.setItem(
        "supplychainx_user",
        JSON.stringify(data.user)
      );

      setToken(data.token);
      setUser(data.user);

      setEmail("");
      setPassword("");
    } catch (error) {
      console.error("Login error:", error);

      setError(
        "Cannot connect to backend. Make sure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  }

  // =========================================================
  // LOAD SHIPMENTS
  // =========================================================

  async function loadShipments() {
    if (!token) {
      return;
    }

    setShipmentLoading(true);
    setShipmentError("");

    try {
      const response = await fetch(
        "http://localhost:5001/shipments",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setShipmentError(data.error || "Failed to load shipments");
        return;
      }

      setShipments(data);
    } catch (error) {
      console.error("Shipment error:", error);

      setShipmentError(
        "Cannot connect to backend. Make sure the backend server is running."
      );
    } finally {
      setShipmentLoading(false);
    }
  }

  // =========================================================
  // LOAD BATCHES
  // =========================================================

  async function loadBatches() {
    if (!token) {
      return;
    }

    setBatchLoading(true);
    setBatchError("");

    try {
      const response = await fetch(
        "http://localhost:5001/batches",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setBatchError(data.error || "Failed to load batches");
        return;
      }

      setBatches(data);
    } catch (error) {
      console.error("Batch error:", error);

      setBatchError(
        "Cannot connect to backend. Make sure the backend server is running."
      );
    } finally {
      setBatchLoading(false);
    }
  }

  // =========================================================
  // LOAD PORTS
  // =========================================================

  async function loadPorts() {
    if (!token) {
      return;
    }

    setPortLoading(true);
    setPortError("");

    try {
      const response = await fetch(
        "http://localhost:5001/ports",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setPortError(data.error || "Failed to load ports");
        return;
      }

      setPorts(data);
    } catch (error) {
      console.error("Port error:", error);

      setPortError(
        "Cannot connect to backend. Make sure the backend server is running."
      );
    } finally {
      setPortLoading(false);
    }
  }

  // =========================================================
  // LOAD CONTAINERS
  // =========================================================

  async function loadContainers() {
    if (!token) {
      return;
    }

    setContainerLoading(true);
    setContainerError("");

    try {
      const response = await fetch(
        "http://localhost:5001/containers",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setContainerError(
          data.error || "Failed to load containers"
        );
        return;
      }

      setContainers(data);
    } catch (error) {
      console.error("Container error:", error);

      setContainerError(
        "Cannot connect to backend. Make sure the backend server is running."
      );
    } finally {
      setContainerLoading(false);
    }
  }

  // =========================================================
  // LOGOUT
  // =========================================================

  function handleLogout() {
    localStorage.removeItem("supplychainx_token");
    localStorage.removeItem("supplychainx_user");

    setToken(null);
    setUser(null);

    setShipments([]);
    setBatches([]);
    setPorts([]);
    setContainers([]);
  }

  // =========================================================
  // LOGIN PAGE
  // =========================================================

  if (!token || !user) {
    return (
      <main className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
        <div className="w-full max-w-md">

          <div className="bg-white rounded-2xl shadow-xl p-8">

            <div className="text-center mb-8">

              <h1 className="text-3xl font-bold text-slate-900">
                SupplyChainX
              </h1>

              <p className="mt-2 text-slate-500">
                Supply Chain Traceability System
              </p>

            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

              </div>

              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>

            <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">

              <p className="font-semibold mb-2">
                Test Accounts
              </p>

              <p>Admin: admin@supplychainx.com</p>
              <p>Port Staff: port@supplychainx.com</p>

            </div>

          </div>

        </div>
      </main>
    );
  }

  // =========================================================
  // DASHBOARD
  // =========================================================

  return (
    <main className="min-h-screen bg-slate-100">

      {/* HEADER */}

      <header className="bg-slate-900 text-white shadow-lg">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-2xl font-bold">
              SupplyChainX
            </h1>

            <p className="text-sm text-slate-300">
              Traceability & Operations
            </p>

          </div>

          <div className="flex items-center gap-4">

            <div className="text-right">

              <p className="font-semibold">
                {user.name}
              </p>

              <p className="text-sm text-slate-300">
                {user.role}
              </p>

            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold hover:bg-red-600"
            >
              Logout
            </button>

          </div>

        </div>

      </header>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-6 py-8">

        {/* =====================================================
            SHIPMENT TRACKING
        ===================================================== */}

        <div className="mb-12">

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Shipment Tracking
            </h2>

            <p className="mt-2 text-slate-500">
              Track shipments retrieved from the SupplyChainX database.
            </p>

          </div>

          {/* SHIPMENT SUMMARY */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Total Shipments
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {shipments.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                At Port
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">

                {
                  shipments.filter(
                    (shipment) => shipment.Status === "At Port"
                  ).length
                }

              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Delayed
              </p>

              <p className="mt-2 text-3xl font-bold text-red-600">

                {
                  shipments.filter(
                    (shipment) => shipment.Status === "Delayed"
                  ).length
                }

              </p>

            </div>

          </div>

          <button
            onClick={loadShipments}
            disabled={shipmentLoading}
            className="mb-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {shipmentLoading
              ? "Loading Shipments..."
              : "Load Shipments"}
          </button>

          {shipmentError && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-red-700">
              {shipmentError}
            </div>
          )}

          {/* SHIPMENT TABLE */}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold text-slate-900">
                Shipment Records
              </h3>

            </div>

            {shipments.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click "Load Shipments" to retrieve shipment data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Shipment No.
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Ship Name
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Voyage
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Date
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Status
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Route
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-slate-200">

                    {shipments.map((shipment) => (

                      <tr
                        key={shipment.Shipment_id}
                        className="hover:bg-slate-50"
                      >

                        <td className="px-6 py-4 font-semibold text-slate-900">
                          {shipment.Shipment_no}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {shipment.Ship_name}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {shipment.Voyage_no}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {new Date(
                            shipment.Shipment_date
                          ).toLocaleDateString()}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              shipment.Status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : shipment.Status === "Delayed"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {shipment.Status}
                          </span>

                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          Port {shipment.Origin_port_id}
                          {" → "}
                          Port {shipment.Destination_port_id}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

        {/* =====================================================
            BATCH TRACKING
        ===================================================== */}

        <div className="mb-12">

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Batch Tracking
            </h2>

            <p className="mt-2 text-slate-500">
              Track product batches and their current status.
            </p>

          </div>

          {/* BATCH SUMMARY */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Total Batches
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {batches.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                In Transit
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">

                {
                  batches.filter(
                    (batch) => batch.Status === "In Transit"
                  ).length
                }

              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Under Recall
              </p>

              <p className="mt-2 text-3xl font-bold text-red-600">

                {
                  batches.filter(
                    (batch) => batch.Status === "Under Recall"
                  ).length
                }

              </p>

            </div>

          </div>

          <button
            onClick={loadBatches}
            disabled={batchLoading}
            className="mb-6 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {batchLoading
              ? "Loading Batches..."
              : "Load Batches"}
          </button>

          {batchError && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-red-700">
              {batchError}
            </div>
          )}

          {/* BATCH TABLE */}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold text-slate-900">
                Batch Records
              </h3>

            </div>

            {batches.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click "Load Batches" to retrieve batch data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Batch No.
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Production Date
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Quantity
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Unit
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Status
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Product ID
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-slate-200">

                    {batches.map((batch) => (

                      <tr
                        key={batch.Batch_id}
                        className="hover:bg-slate-50"
                      >

                        <td className="px-6 py-4 font-semibold text-slate-900">
                          {batch.Batch_no}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {new Date(
                            batch.Production_date
                          ).toLocaleDateString()}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {batch.Quantity}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {batch.Unit}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              batch.Status === "Under Recall"
                                ? "bg-red-100 text-red-700"
                                : batch.Status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {batch.Status}
                          </span>

                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {batch.Product_id}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

        {/* =====================================================
            PORT MONITORING
        ===================================================== */}

        <div className="mb-12">

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Port Monitoring
            </h2>

            <p className="mt-2 text-slate-500">
              Monitor ports available in the SupplyChainX network.
            </p>

          </div>

          {/* PORT SUMMARY */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Total Ports
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {ports.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Countries
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {new Set(ports.map((port) => port.Country)).size}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Cities
              </p>

              <p className="mt-2 text-3xl font-bold text-purple-600">
                {new Set(ports.map((port) => port.City)).size}
              </p>

            </div>

          </div>

          <button
            onClick={loadPorts}
            disabled={portLoading}
            className="mb-6 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {portLoading
              ? "Loading Ports..."
              : "Load Ports"}
          </button>

          {portError && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-red-700">
              {portError}
            </div>
          )}

          {/* PORT TABLE */}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold text-slate-900">
                Port Records
              </h3>

            </div>

            {ports.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click "Load Ports" to retrieve port data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Port Code
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Port Name
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Location
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        City
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Country
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-slate-200">

                    {ports.map((port) => (

                      <tr
                        key={port.Port_id}
                        className="hover:bg-slate-50"
                      >

                        <td className="px-6 py-4 font-semibold text-slate-900">
                          {port.Port_code}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {port.Port_name}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {port.Location}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {port.City}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {port.Country}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

        {/* =====================================================
            CONTAINER TRACKING
        ===================================================== */}

        <div>

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Container Tracking
            </h2>

            <p className="mt-2 text-slate-500">
              Track containers assigned to shipments.
            </p>

          </div>

          {/* CONTAINER SUMMARY */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Total Containers
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {containers.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Reefer Containers
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">

                {
                  containers.filter(
                    (container) => container.Type === "Reefer"
                  ).length
                }

              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">

              <p className="text-sm text-slate-500">
                Delayed
              </p>

              <p className="mt-2 text-3xl font-bold text-red-600">

                {
                  containers.filter(
                    (container) => container.Status === "Delayed"
                  ).length
                }

              </p>

            </div>

          </div>

          <button
            onClick={loadContainers}
            disabled={containerLoading}
            className="mb-6 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {containerLoading
              ? "Loading Containers..."
              : "Load Containers"}
          </button>

          {containerError && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-red-700">
              {containerError}
            </div>
          )}

          {/* CONTAINER TABLE */}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold text-slate-900">
                Container Records
              </h3>

            </div>

            {containers.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click "Load Containers" to retrieve container data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Container No.
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Shipment ID
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Type
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Size
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Capacity
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                        Status
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-slate-200">

                    {containers.map((container) => (

                      <tr
                        key={container.Container_id}
                        className="hover:bg-slate-50"
                      >

                        <td className="px-6 py-4 font-semibold text-slate-900">
                          {container.Container_no}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {container.Shipment_id}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {container.Type}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {container.Size}
                        </td>

                        <td className="px-6 py-4 text-slate-700">
                          {container.Capacity}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              container.Status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : container.Status === "Delayed"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {container.Status}
                          </span>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

      </section>

    </main>
  );
}