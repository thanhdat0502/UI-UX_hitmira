import React from "react";
import { Sidebar } from "@/components/layout/sidebar";

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-on-background h-screen overflow-hidden flex">
      <Sidebar />
      <div className="flex-1 ml-0 md:ml-[280px] flex flex-col h-screen relative">
        {children}
      </div>
    </div>
  );
}
