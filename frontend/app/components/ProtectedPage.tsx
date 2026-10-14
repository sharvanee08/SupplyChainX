"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, type SupplyChainUser } from "@/lib/auth";

type Props = {
  children: React.ReactNode;
  allowedRoles?: string[];
};

export default function ProtectedPage({
  children,
  allowedRoles,
}: Props) {
  const router = useRouter();
  const [user, setUser] = useState<SupplyChainUser | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
      router.replace("/dashboard");
      return;
    }

    setChecked(true);
  }, [allowedRoles, router]);

  if (!checked || !user) {
    return <p className="p-8 text-gray-700">Checking access...</p>;
  }

  return <>{children}</>;
}
