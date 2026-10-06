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

const API_URL = "http://localhost:5001";

export default function Home() {
  /* =========================================================
     LOGIN
  ========================================================= */

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* =========================================================
     DATA
  ========================================================= */

  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [ports, setPorts] = useState<Port[]>([]);
  const [containers, setContainers] = useState<Container[]>([]);

  /* =========================================================
     LOADING STATES
  ========================================================= */

  const [shipmentLoading, setShipmentLoading] = useState(false);
  const [batchLoading, setBatchLoading] = useState(false);
  const [portLoading, setPortLoading] = useState(false);
  const [containerLoading, setContainerLoading] = useState(false);

  /* =========================================================
     ERROR STATES
  ========================================================= */

  const [shipmentError, setShipmentError] = useState("");
  const [batchError, setBatchError] = useState("");
  const [portError, setPortError] = useState("");
  const [containerError, setContainerError] = useState("");

  /* =========================================================
     SEARCH / FILTER STATES
  ========================================================= */

  const [shipmentSearch, setShipmentSearch] = useState("");
  const [shipmentStatusFilter, setShipmentStatusFilter] =
    useState("All");

  const [batchSearch, setBatchSearch] = useState("");
  const [batchStatusFilter, setBatchStatusFilter] =
    useState("All");

  const [portSearch, setPortSearch] = useState("");

  const [containerSearch, setContainerSearch] = useState("");
  const [containerTypeFilter, setContainerTypeFilter] =
    useState("All");
  const [containerStatusFilter, setContainerStatusFilter] =
    useState("All");

  /* =========================================================
     RESTORE LOGIN
  ========================================================= */

  useEffect(() => {
    const savedToken = localStorage.getItem(
      "supplychainx_token"
    );

    const savedUser = localStorage.getItem(
      "supplychainx_user"
    );

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("supplychainx_token");
        localStorage.removeItem("supplychainx_user");
      }
    }
  }, []);

  /* =========================================================
     LOGIN
  ========================================================= */

  async function handleLogin(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/login`, {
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

      localStorage.setItem(
        "supplychainx_token",
        data.token
      );

      localStorage.setItem(
        "supplychainx_user",
        JSON.stringify(data.user)
      );

      setToken(data.token);
      setUser(data.user);

      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);

      setError(
        "Cannot connect to backend. Make sure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  }

  /* =========================================================
     LOAD SHIPMENTS
  ========================================================= */

  async function loadShipments() {
    if (!token) return;

    setShipmentLoading(true);
    setShipmentError("");

    try {
      const response = await fetch(
        `${API_URL}/shipments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setShipmentError(
          data.error || "Failed to load shipments"
        );
        return;
      }

      setShipments(data);
    } catch (err) {
      console.error(err);

      setShipmentError(
        "Cannot connect to backend."
      );
    } finally {
      setShipmentLoading(false);
    }
  }

  /* =========================================================
     LOAD BATCHES
  ========================================================= */

  async function loadBatches() {
    if (!token) return;

    setBatchLoading(true);
    setBatchError("");

    try {
      const response = await fetch(
        `${API_URL}/batches`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setBatchError(
          data.error || "Failed to load batches"
        );
        return;
      }

      setBatches(data);
    } catch (err) {
      console.error(err);

      setBatchError(
        "Cannot connect to backend."
      );
    } finally {
      setBatchLoading(false);
    }
  }

  /* =========================================================
     LOAD PORTS
  ========================================================= */

  async function loadPorts() {
    if (!token) return;

    setPortLoading(true);
    setPortError("");

    try {
      const response = await fetch(
        `${API_URL}/ports`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setPortError(
          data.error || "Failed to load ports"
        );
        return;
      }

      setPorts(data);
    } catch (err) {
      console.error(err);

      setPortError(
        "Cannot connect to backend."
      );
    } finally {
      setPortLoading(false);
    }
  }

  /* =========================================================
     LOAD CONTAINERS
  ========================================================= */

  async function loadContainers() {
    if (!token) return;

    setContainerLoading(true);
    setContainerError("");

    try {
      const response = await fetch(
        `${API_URL}/containers`,
        {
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
    } catch (err) {
      console.error(err);

      setContainerError(
        "Cannot connect to backend."
      );
    } finally {
      setContainerLoading(false);
    }
  }

  /* =========================================================
     LOGOUT
  ========================================================= */

  function handleLogout() {
    localStorage.removeItem(
      "supplychainx_token"
    );

    localStorage.removeItem(
      "supplychainx_user"
    );

    setToken(null);
    setUser(null);

    setShipments([]);
    setBatches([]);
    setPorts([]);
    setContainers([]);

    setShipmentSearch("");
    setShipmentStatusFilter("All");

    setBatchSearch("");
    setBatchStatusFilter("All");

    setPortSearch("");

    setContainerSearch("");
    setContainerTypeFilter("All");
    setContainerStatusFilter("All");
  }

  /* =========================================================
     FILTER SHIPMENTS
  ========================================================= */

  const filteredShipments = shipments.filter(
    (shipment) => {
      const search =
        shipmentSearch.toLowerCase().trim();

      const matchesSearch =
        search === "" ||
        shipment.Shipment_no
          .toLowerCase()
          .includes(search) ||
        shipment.Ship_name
          .toLowerCase()
          .includes(search) ||
        shipment.Voyage_no
          .toLowerCase()
          .includes(search) ||
        String(shipment.Shipment_id).includes(
          search
        );

      const matchesStatus =
        shipmentStatusFilter === "All" ||
        shipment.Status === shipmentStatusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  /* =========================================================
     FILTER BATCHES
  ========================================================= */

  const filteredBatches = batches.filter(
    (batch) => {
      const search =
        batchSearch.toLowerCase().trim();

      const matchesSearch =
        search === "" ||
        batch.Batch_no
          .toLowerCase()
          .includes(search) ||
        String(batch.Batch_id).includes(search) ||
        String(batch.Product_id).includes(search) ||
        batch.Unit
          .toLowerCase()
          .includes(search);

      const matchesStatus =
        batchStatusFilter === "All" ||
        batch.Status === batchStatusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  /* =========================================================
     FILTER PORTS
  ========================================================= */

  const filteredPorts = ports.filter(
    (port) => {
      const search =
        portSearch.toLowerCase().trim();

      return (
        search === "" ||
        port.Port_code
          .toLowerCase()
          .includes(search) ||
        port.Port_name
          .toLowerCase()
          .includes(search) ||
        port.Location
          .toLowerCase()
          .includes(search) ||
        port.City
          .toLowerCase()
          .includes(search) ||
        port.Country
          .toLowerCase()
          .includes(search)
      );
    }
  );

  /* =========================================================
     FILTER CONTAINERS
  ========================================================= */

  const filteredContainers =
    containers.filter((container) => {
      const search =
        containerSearch.toLowerCase().trim();

      const matchesSearch =
        search === "" ||
        container.Container_no
          .toLowerCase()
          .includes(search) ||
        String(container.Container_id).includes(
          search
        ) ||
        String(container.Shipment_id).includes(
          search
        );

      const matchesType =
        containerTypeFilter === "All" ||
        container.Type === containerTypeFilter;

      const matchesStatus =
        containerStatusFilter === "All" ||
        container.Status === containerStatusFilter;

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus
      );
    });

  /* =========================================================
     LOGIN SCREEN
  ========================================================= */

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

            <form
              onSubmit={handleLogin}
              className="space-y-5"
            >

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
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
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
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
                className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {loading
                  ? "Logging in..."
                  : "Login"}
              </button>

            </form>

            <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">

              <p className="font-semibold mb-2">
                Test Accounts
              </p>

              <p>
                Admin: admin@supplychainx.com
              </p>

              <p>
                Port Staff: port@supplychainx.com
              </p>

            </div>

          </div>

        </div>

      </main>
    );
  }

  /* =========================================================
     DASHBOARD
  ========================================================= */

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
              Traceability &amp; Operations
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
              className="rounded-lg bg-red-500 px-4 py-2 font-semibold hover:bg-red-600"
            >
              Logout
            </button>

          </div>

        </div>

      </header>

      <section className="max-w-7xl mx-auto px-6 py-8 space-y-12">

        {/* =====================================================
            SHIPMENT TRACKING
        ===================================================== */}

        <section>

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Shipment Tracking
            </h2>

            <p className="mt-2 text-slate-500">
              Track shipments retrieved from the SupplyChainX database.
            </p>

          </div>

          {/* SUMMARY */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Total Shipments
              </p>

              <p className="mt-2 text-3xl font-bold">
                {shipments.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                At Port
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {
                  shipments.filter(
                    (item) =>
                      item.Status === "At Port"
                  ).length
                }
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Delayed
              </p>

              <p className="mt-2 text-3xl font-bold text-red-600">
                {
                  shipments.filter(
                    (item) =>
                      item.Status === "Delayed"
                  ).length
                }
              </p>

            </div>

          </div>

          <button
            onClick={loadShipments}
            disabled={shipmentLoading}
            className="mb-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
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

          {/* SEARCH */}

          {shipments.length > 0 && (

            <div className="mb-6 bg-white rounded-xl shadow-sm border border-slate-200 p-5">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Search Shipments
                  </label>

                  <input
                    type="text"
                    value={shipmentSearch}
                    onChange={(event) =>
                      setShipmentSearch(
                        event.target.value
                      )
                    }
                    placeholder="Shipment no., ship name, voyage, or ID"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />

                </div>

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Filter by Status
                  </label>

                  <select
                    value={shipmentStatusFilter}
                    onChange={(event) =>
                      setShipmentStatusFilter(
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  >

                    <option value="All">
                      All Statuses
                    </option>

                    <option value="At Port">
                      At Port
                    </option>

                    <option value="Delayed">
                      Delayed
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                  </select>

                </div>

              </div>

              <p className="mt-3 text-sm text-slate-500">
                Showing {filteredShipments.length} of{" "}
                {shipments.length} shipments
              </p>

            </div>

          )}

          {/* TABLE */}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold">
                Shipment Records
              </h3>

            </div>

            {shipments.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click &quot;Load Shipments&quot; to retrieve shipment data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4">
                        Shipment No.
                      </th>

                      <th className="px-6 py-4">
                        Ship Name
                      </th>

                      <th className="px-6 py-4">
                        Voyage
                      </th>

                      <th className="px-6 py-4">
                        Date
                      </th>

                      <th className="px-6 py-4">
                        Status
                      </th>

                      <th className="px-6 py-4">
                        Route
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y">

                    {filteredShipments.map(
                      (shipment) => (

                        <tr
                          key={shipment.Shipment_id}
                          className="hover:bg-slate-50"
                        >

                          <td className="px-6 py-4 font-semibold">
                            {shipment.Shipment_no}
                          </td>

                          <td className="px-6 py-4">
                            {shipment.Ship_name}
                          </td>

                          <td className="px-6 py-4">
                            {shipment.Voyage_no}
                          </td>

                          <td className="px-6 py-4">
                            {new Date(
                              shipment.Shipment_date
                            ).toLocaleDateString()}
                          </td>

                          <td className="px-6 py-4">

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                shipment.Status ===
                                "Delayed"
                                  ? "bg-red-100 text-red-700"
                                  : shipment.Status ===
                                    "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {shipment.Status}
                            </span>

                          </td>

                          <td className="px-6 py-4">
                            Port{" "}
                            {shipment.Origin_port_id}
                            {" → "}
                            Port{" "}
                            {shipment.Destination_port_id}
                          </td>

                        </tr>

                      )
                    )}

                    {filteredShipments.length ===
                      0 && (

                      <tr>

                        <td
                          colSpan={6}
                          className="px-6 py-10 text-center text-slate-500"
                        >
                          No shipments match your search or filter.
                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </section>

        {/* =====================================================
            BATCH TRACKING
        ===================================================== */}

        <section>

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Batch Tracking
            </h2>

            <p className="mt-2 text-slate-500">
              Track product batches and their current status.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Total Batches
              </p>

              <p className="mt-2 text-3xl font-bold">
                {batches.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                In Transit
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {
                  batches.filter(
                    (item) =>
                      item.Status === "In Transit"
                  ).length
                }
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Under Recall
              </p>

              <p className="mt-2 text-3xl font-bold text-red-600">
                {
                  batches.filter(
                    (item) =>
                      item.Status === "Under Recall"
                  ).length
                }
              </p>

            </div>

          </div>

          <button
            onClick={loadBatches}
            disabled={batchLoading}
            className="mb-6 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-60"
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

          {batches.length > 0 && (

            <div className="mb-6 bg-white rounded-xl shadow-sm border border-slate-200 p-5">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Search Batches
                  </label>

                  <input
                    type="text"
                    value={batchSearch}
                    onChange={(event) =>
                      setBatchSearch(
                        event.target.value
                      )
                    }
                    placeholder="Batch no., batch ID, product ID, or unit"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-purple-500"
                  />

                </div>

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Filter by Status
                  </label>

                  <select
                    value={batchStatusFilter}
                    onChange={(event) =>
                      setBatchStatusFilter(
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-purple-500"
                  >

                    <option value="All">
                      All Statuses
                    </option>

                    <option value="In Transit">
                      In Transit
                    </option>

                    <option value="Under Recall">
                      Under Recall
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                  </select>

                </div>

              </div>

              <p className="mt-3 text-sm text-slate-500">
                Showing {filteredBatches.length} of{" "}
                {batches.length} batches
              </p>

            </div>

          )}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold">
                Batch Records
              </h3>

            </div>

            {batches.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click &quot;Load Batches&quot; to retrieve batch data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4">
                        Batch No.
                      </th>

                      <th className="px-6 py-4">
                        Production Date
                      </th>

                      <th className="px-6 py-4">
                        Quantity
                      </th>

                      <th className="px-6 py-4">
                        Unit
                      </th>

                      <th className="px-6 py-4">
                        Status
                      </th>

                      <th className="px-6 py-4">
                        Product ID
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y">

                    {filteredBatches.map(
                      (batch) => (

                        <tr
                          key={batch.Batch_id}
                          className="hover:bg-slate-50"
                        >

                          <td className="px-6 py-4 font-semibold">
                            {batch.Batch_no}
                          </td>

                          <td className="px-6 py-4">
                            {new Date(
                              batch.Production_date
                            ).toLocaleDateString()}
                          </td>

                          <td className="px-6 py-4">
                            {batch.Quantity}
                          </td>

                          <td className="px-6 py-4">
                            {batch.Unit}
                          </td>

                          <td className="px-6 py-4">

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                batch.Status ===
                                "Under Recall"
                                  ? "bg-red-100 text-red-700"
                                  : batch.Status ===
                                    "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {batch.Status}
                            </span>

                          </td>

                          <td className="px-6 py-4">
                            {batch.Product_id}
                          </td>

                        </tr>

                      )
                    )}

                    {filteredBatches.length === 0 && (

                      <tr>

                        <td
                          colSpan={6}
                          className="px-6 py-10 text-center text-slate-500"
                        >
                          No batches match your search or filter.
                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </section>

        {/* =====================================================
            PORT MONITORING
        ===================================================== */}

        <section>

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Port Monitoring
            </h2>

            <p className="mt-2 text-slate-500">
              Monitor ports available in the SupplyChainX network.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Total Ports
              </p>

              <p className="mt-2 text-3xl font-bold">
                {ports.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Countries
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {
                  new Set(
                    ports.map(
                      (port) => port.Country
                    )
                  ).size
                }
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Cities
              </p>

              <p className="mt-2 text-3xl font-bold text-purple-600">
                {
                  new Set(
                    ports.map(
                      (port) => port.City
                    )
                  ).size
                }
              </p>

            </div>

          </div>

          <button
            onClick={loadPorts}
            disabled={portLoading}
            className="mb-6 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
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

          {ports.length > 0 && (

            <div className="mb-6 bg-white rounded-xl shadow-sm border border-slate-200 p-5">

              <label className="block text-sm font-medium text-slate-700 mb-2">
                Search Ports
              </label>

              <input
                type="text"
                value={portSearch}
                onChange={(event) =>
                  setPortSearch(
                    event.target.value
                  )
                }
                placeholder="Port code, name, location, city, or country"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
              />

              <p className="mt-3 text-sm text-slate-500">
                Showing {filteredPorts.length} of{" "}
                {ports.length} ports
              </p>

            </div>

          )}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold">
                Port Records
              </h3>

            </div>

            {ports.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click &quot;Load Ports&quot; to retrieve port data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4">
                        Port Code
                      </th>

                      <th className="px-6 py-4">
                        Port Name
                      </th>

                      <th className="px-6 py-4">
                        Location
                      </th>

                      <th className="px-6 py-4">
                        City
                      </th>

                      <th className="px-6 py-4">
                        Country
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y">

                    {filteredPorts.map(
                      (port) => (

                        <tr
                          key={port.Port_id}
                          className="hover:bg-slate-50"
                        >

                          <td className="px-6 py-4 font-semibold">
                            {port.Port_code}
                          </td>

                          <td className="px-6 py-4">
                            {port.Port_name}
                          </td>

                          <td className="px-6 py-4">
                            {port.Location}
                          </td>

                          <td className="px-6 py-4">
                            {port.City}
                          </td>

                          <td className="px-6 py-4">
                            {port.Country}
                          </td>

                        </tr>

                      )
                    )}

                    {filteredPorts.length === 0 && (

                      <tr>

                        <td
                          colSpan={5}
                          className="px-6 py-10 text-center text-slate-500"
                        >
                          No ports match your search.
                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </section>

        {/* =====================================================
            CONTAINER TRACKING
        ===================================================== */}

        <section>

          <div className="mb-6">

            <h2 className="text-3xl font-bold text-slate-900">
              Container Tracking
            </h2>

            <p className="mt-2 text-slate-500">
              Track containers assigned to shipments.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Total Containers
              </p>

              <p className="mt-2 text-3xl font-bold">
                {containers.length}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Reefer Containers
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {
                  containers.filter(
                    (item) =>
                      item.Type === "Reefer"
                  ).length
                }
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

              <p className="text-sm text-slate-500">
                Delayed
              </p>

              <p className="mt-2 text-3xl font-bold text-red-600">
                {
                  containers.filter(
                    (item) =>
                      item.Status === "Delayed"
                  ).length
                }
              </p>

            </div>

          </div>

          <button
            onClick={loadContainers}
            disabled={containerLoading}
            className="mb-6 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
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

          {/* CONTAINER SEARCH */}

          {containers.length > 0 && (

            <div className="mb-6 bg-white rounded-xl shadow-sm border border-slate-200 p-5">

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Search Containers
                  </label>

                  <input
                    type="text"
                    value={containerSearch}
                    onChange={(event) =>
                      setContainerSearch(
                        event.target.value
                      )
                    }
                    placeholder="Container no., container ID, or shipment ID"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
                  />

                </div>

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Filter by Type
                  </label>

                  <select
                    value={containerTypeFilter}
                    onChange={(event) =>
                      setContainerTypeFilter(
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
                  >

                    <option value="All">
                      All Types
                    </option>

                    <option value="Reefer">
                      Reefer
                    </option>

                    <option value="Dry">
                      Dry
                    </option>

                  </select>

                </div>

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Filter by Status
                  </label>

                  <select
                    value={containerStatusFilter}
                    onChange={(event) =>
                      setContainerStatusFilter(
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
                  >

                    <option value="All">
                      All Statuses
                    </option>

                    <option value="At Port">
                      At Port
                    </option>

                    <option value="Delayed">
                      Delayed
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                  </select>

                </div>

              </div>

              <p className="mt-3 text-sm text-slate-500">
                Showing {filteredContainers.length} of{" "}
                {containers.length} containers
              </p>

            </div>

          )}

          {/* CONTAINER TABLE */}

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">

              <h3 className="text-xl font-bold">
                Container Records
              </h3>

            </div>

            {containers.length === 0 ? (

              <div className="p-10 text-center text-slate-500">
                Click &quot;Load Containers&quot; to retrieve container data.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-slate-50">

                    <tr>

                      <th className="px-6 py-4">
                        Container No.
                      </th>

                      <th className="px-6 py-4">
                        Shipment ID
                      </th>

                      <th className="px-6 py-4">
                        Type
                      </th>

                      <th className="px-6 py-4">
                        Size
                      </th>

                      <th className="px-6 py-4">
                        Capacity
                      </th>

                      <th className="px-6 py-4">
                        Status
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y">

                    {filteredContainers.map(
                      (container) => (

                        <tr
                          key={container.Container_id}
                          className="hover:bg-slate-50"
                        >

                          <td className="px-6 py-4 font-semibold">
                            {container.Container_no}
                          </td>

                          <td className="px-6 py-4">
                            {container.Shipment_id}
                          </td>

                          <td className="px-6 py-4">
                            {container.Type}
                          </td>

                          <td className="px-6 py-4">
                            {container.Size}
                          </td>

                          <td className="px-6 py-4">
                            {container.Capacity}
                          </td>

                          <td className="px-6 py-4">

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                container.Status ===
                                "Delayed"
                                  ? "bg-red-100 text-red-700"
                                  : container.Status ===
                                    "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {container.Status}
                            </span>

                          </td>

                        </tr>

                      )
                    )}

                    {filteredContainers.length ===
                      0 && (

                      <tr>

                        <td
                          colSpan={6}
                          className="px-6 py-10 text-center text-slate-500"
                        >
                          No containers match your search or filters.
                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </section>

      </section>

    </main>
  );
}