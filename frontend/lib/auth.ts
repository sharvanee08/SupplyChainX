export type SupplyChainUser = {
  user_id: number;
  name: string;
  email: string;
  role: string;
};

const USER_KEY = "supplychainx_user";

export function getCurrentUser(): SupplyChainUser | null {
  if (typeof window === "undefined") return null;

  const storedUser = sessionStorage.getItem(USER_KEY);

  if (!storedUser) return null;

  try {
    return JSON.parse(storedUser) as SupplyChainUser;
  } catch {
    sessionStorage.removeItem(USER_KEY);
    return null;
  }
}

export function logout(): void {
  sessionStorage.removeItem(USER_KEY);
  window.location.href = "/login";
}
