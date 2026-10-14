import type { Metadata } from "next";
import Link from "next/link";
import AuthControls from "./components/AuthControls";
import "./globals.css";

export const metadata: Metadata = {
  title: "SupplyChainX",
  description: "Integrated Supply Chain Logistics & Traceability System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <nav className="border-b bg-white px-8 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-2xl font-bold text-gray-900"
            >
              SupplyChainX
            </Link>

            <div className="flex items-center gap-6">
              <Link
                href="/dashboard"
                className="font-medium text-gray-700 hover:text-blue-600"
              >
                Dashboard
              </Link>

              <Link
                href="/sensors"
                className="font-medium text-gray-700 hover:text-blue-600"
              >
                Sensors
              </Link>

              <Link
                href="/recalls"
                className="font-medium text-gray-700 hover:text-blue-600"
              >
                Recalls
              </Link>

              <Link
                href="/recall-impact"
                className="font-medium text-gray-700 hover:text-blue-600"
              >
                Recall Impact
              </Link>

              <AuthControls />
            </div>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
