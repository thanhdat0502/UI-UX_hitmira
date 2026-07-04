import React from "react";
import Link from "next/link";
import { Plus, Search, MessageSquare, Settings, LogOut } from "lucide-react";

export function Sidebar() {
  return (
    <nav className="hidden md:flex flex-col w-[280px] h-full fixed left-0 top-0 bg-white/80 backdrop-blur-xl border-r border-white/20 shadow-sm p-4 z-50">
      {/* Brand & User Profile */}
      <div className="flex items-center gap-3 mb-6 p-2">
        <img
          alt="HIT MIRA Logo"
          className="w-10 h-10 rounded-md object-contain shadow-sm"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU9H5xxaTuMBlUbf1_eItcKWXQeM1a5HutBwpPBN7YKsII697ZrQjoU6D2lJ0eE3N3LuFKZnvJ9QjLiIgR5Pjn3zwkG-rbTzOJiHss6SqfbH5nSPjYbXxE6hwOa9-F25PYRxIrYTrWlyD9n0HrKInzh3neer0rql5DciGew1o5QdD0fHzqIY31y5JMHJjwuu6CV8SER_DbFED8tVEsvfn49DeQaWQj5zqjhwLwqhpDjByXzmgFmQV1f8BiC9gC2txXXIgjtNdTUL0"
        />
        <div className="flex flex-col">
          <span className="font-headline-md text-headline-md font-black text-primary">
            HIT MIRA
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            Academic Assistant
          </span>
        </div>
      </div>
      
      {/* CTA New Chat */}
      <button className="w-full bg-primary text-white rounded-lg py-3 px-4 flex items-center justify-center gap-2 mb-6 hover:bg-primary-container transition-colors duration-200 active:scale-95">
        <Plus className="w-5 h-5" />
        <span className="font-label-md text-label-md font-semibold">
          New Chat
        </span>
      </button>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-on-surface-variant w-4 h-4" />
        <input
          className="w-full bg-surface-container-low border border-outline-variant rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          placeholder="Search history..."
          type="text"
        />
      </div>

      {/* Chat History List */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-2">
        <p className="font-label-sm text-label-sm text-outline mb-2 px-2 uppercase tracking-wider">
          History
        </p>
        <Link
          className="flex items-center gap-3 p-3 rounded-lg text-primary font-bold bg-primary/5 hover:bg-primary/10 transition-colors duration-200 group"
          href="#"
        >
          <MessageSquare className="w-4 h-4 opacity-70 group-hover:opacity-100" />
          <span className="font-body-md text-body-md truncate">
            HIT Open Day 2025
          </span>
        </Link>
        <Link
          className="flex items-center gap-3 p-3 rounded-lg text-on-surface-variant hover:bg-primary/10 transition-colors duration-200 group"
          href="#"
        >
          <MessageSquare className="w-4 h-4 opacity-70 group-hover:opacity-100" />
          <span className="font-body-md text-body-md truncate">
            Tuyển Thành Viên HIT
          </span>
        </Link>
        <Link
          className="flex items-center gap-3 p-3 rounded-lg text-on-surface-variant hover:bg-primary/10 transition-colors duration-200 group"
          href="#"
        >
          <MessageSquare className="w-4 h-4 opacity-70 group-hover:opacity-100" />
          <span className="font-body-md text-body-md truncate">
            HIT Tech Show
          </span>
        </Link>
        <Link
          className="flex items-center gap-3 p-3 rounded-lg text-on-surface-variant hover:bg-primary/10 transition-colors duration-200 group"
          href="#"
        >
          <MessageSquare className="w-4 h-4 opacity-70 group-hover:opacity-100" />
          <span className="font-body-md text-body-md truncate">
            Nội Quy CLB
          </span>
        </Link>
        <Link
          className="flex items-center gap-3 p-3 rounded-lg text-on-surface-variant hover:bg-primary/10 transition-colors duration-200 group"
          href="#"
        >
          <MessageSquare className="w-4 h-4 opacity-70 group-hover:opacity-100" />
          <span className="font-body-md text-body-md truncate">
            Hackathon HIT
          </span>
        </Link>
      </div>

      {/* Footer Actions */}
      <div className="mt-auto pt-4 border-t border-outline-variant/30 space-y-1">
        <button className="w-full flex items-center gap-3 p-3 rounded-lg text-on-surface-variant hover:bg-primary/10 transition-colors duration-200">
          <Settings className="w-5 h-5" />
          <span className="font-label-md text-label-md font-medium">
            Settings
          </span>
        </button>
        <button className="w-full flex items-center gap-3 p-3 rounded-lg text-on-surface-variant hover:bg-error-container hover:text-error transition-colors duration-200">
          <LogOut className="w-5 h-5" />
          <span className="font-label-md text-label-md font-medium">
            Logout
          </span>
        </button>
      </div>
    </nav>
  );
}
