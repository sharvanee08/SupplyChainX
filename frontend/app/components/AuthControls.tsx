"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCurrentUser, logout, type SupplyChainUser } from "@/lib/auth";

export default function AuthControls() {
  const [user, setUser] = useState<SupplyChainUser | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());

    const handleStorage = () => setUser(getCurrentUser());
    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  if (!user) {
    return (
      <Link
        href="/login"
        className="font-medium text-blue-600 hover:text-blue-800"
      >
        Login
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-gray-700">
        {user.name} ({user.role})
      </span>
      <button
        onClick={logout}
        className="font-medium text-red-600 hover:text-red-800"
      >
        Logout
      </button>
    </div>
  );
}
