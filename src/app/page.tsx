import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-linear-to-r from-indigo-500 to-purple-500 text-white">
      <h1 className="text-5xl font-bold mb-4">Social Media Dashboard</h1>
      <p className="mb-8 text-lg">Monitor your social platforms from one place.</p>
      <Link
        href="/dashboard"
        className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-300 transition"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}
