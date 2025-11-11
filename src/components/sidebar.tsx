import { HomeIcon, ChartBarIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md flex flex-col">
      <div className="p-6 text-2xl font-bold text-indigo-600">Dashboard</div>
      <nav className="flex flex-col p-4 space-y-4">
        <Link href="/dashboard" className="flex items-center space-x-3 text-gray-700 hover:text-indigo-600">
          <HomeIcon className="w-5 h-5" /> <span>Overview</span>
        </Link>
        <Link href="#" className="flex items-center space-x-3 text-gray-700 hover:text-indigo-600">
          <ChartBarIcon className="w-5 h-5" /> <span>Analytics</span>
        </Link>
        <Link href="#" className="flex items-center space-x-3 text-gray-700 hover:text-indigo-600">
          <Cog6ToothIcon className="w-5 h-5" /> <span>Settings</span>
        </Link>
      </nav>
    </aside>
  );
}
