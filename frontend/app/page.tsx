import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-gray-900">
          SupplyChainX
        </h1>

        <p className="mt-3 text-lg text-gray-700">
          Integrated Supply Chain Logistics & Traceability System
        </p>

        <p className="mt-4 max-w-3xl text-gray-600">
          Monitor shipments, analyze IoT sensor data, manage product
          recalls, and trace their impact across the supply chain.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <HomeCard
            title="Dashboard"
            description="View overall supply chain metrics."
            href="/dashboard"
          />

          <HomeCard
            title="Sensor Analytics"
            description="Analyze temperature and humidity data."
            href="/sensors"
          />

          <HomeCard
            title="Recall Management"
            description="Monitor active product recalls."
            href="/recalls"
          />

          <HomeCard
            title="Recall Impact"
            description="Identify affected shipments and retailers."
            href="/recall-impact"
          />
        </div>
      </div>
    </main>
  );
}

function HomeCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
    >
      <h2 className="text-xl font-semibold text-gray-900">
        {title}
      </h2>

      <p className="mt-3 text-gray-600">{description}</p>

      <p className="mt-5 font-medium text-blue-600">
        Open →
      </p>
    </Link>
  );
}