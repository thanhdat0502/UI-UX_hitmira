import React from "react";
import { Sidebar } from "@/components/layout/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-on-surface h-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 ml-0 md:ml-[280px] flex flex-col h-full bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCh4fh7g7TniEzcxOGT5gibQoj7j5aG9dk7n15jNquMkpO1LE4JWvflxbAtDt5XzfHNgQgKRxGfmzF1YHXHs8KEaTV1ihKGGlC0JJEKd557g3L3UKWSTM2jmS0-Gh1-kt0UhpN8qJE62d_VYcnRwFtPdxrpB9fVifWc7qGogTzmMpBnkBy6sUQHG7ZvpIY7dmHT58j_mfOzZgKPEiTej9tAe_5pbKkouBuvwDJSmrWa0huAKJcmtEXmvjHxfvz1ayEUGchmeH8f1K4')] bg-cover bg-center">
        {children}
      </div>
    </div>
  );
}
