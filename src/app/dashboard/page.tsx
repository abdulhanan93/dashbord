"use client";


import ChartCard from "@/components/chartcard";
import Card from "@/components/card";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

export default function DashboardPage() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="Instagram Followers" value="12.4k" growth="+8%" />
          <Card title="Twitter Followers" value="9.7k" growth="+5%" />
          <Card title="LinkedIn Connections" value="5.2k" growth="+2%" />

          <div className="col-span-full">
            <ChartCard />
          </div>
        </main>
      </div>
    </div>
  );
}
