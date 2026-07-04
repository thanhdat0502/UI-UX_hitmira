import React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  GraduationCap,
  Calendar,
  FlaskConical,
  HelpCircle,
  Info,
  Mail,
  User,
  Settings,
} from "lucide-react";

export function ProfileSidebar() {
  return (
    <>
      <aside className="hidden lg:flex flex-col h-screen fixed left-0 top-0 p-4 w-64 bg-surface border-r border-outline-variant z-40">
        <div className="flex items-center gap-3 mb-8 px-2">
          <img
            alt="HIT MIRA Logo"
            className="w-12 h-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeFVN8cM_wDC9HKOPin5F0wgpV99zyd6_jC04vUGHF7uzV43NuT6uA-K-NiTXFYxho17Pxtogbn524OQ6xYU1CRYVpWUR4dSYEZX7bHSdkVCKdOqtv2-UTPr7dBQnzglztU_CXHrqEFnlCHpl8IjJaYgD-Mn9-N0G-cbhmDLyCwaIh5NttERy6_z5I3IeAKXZh8lFQ4BviA8et5llChXmBisds9kyj9KwnRrnFWVUS6rL4oWng0GbOaU0u_fVQ5J2DDWYNIYVTJMQ"
          />
          <div className="flex flex-col">
            <span className="text-headline-md font-headline-md font-bold text-primary">
              HIT MIRA
            </span>
            <span className="text-label-sm font-label-sm text-secondary">
              Academic AI Assistant
            </span>
          </div>
        </div>
        <nav className="flex-1 flex flex-col gap-2">
          <Link
            className="flex items-center gap-3 text-secondary hover:bg-surface-variant hover:text-on-surface-variant rounded-lg px-4 py-3 hover:bg-surface-container-high transition-colors duration-200"
            href="/dashboard"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-label-md font-label-md">Dashboard</span>
          </Link>
          <Link
            className="flex items-center gap-3 text-secondary hover:bg-surface-variant hover:text-on-surface-variant rounded-lg px-4 py-3 hover:bg-surface-container-high transition-colors duration-200"
            href="#"
          >
            <GraduationCap className="w-5 h-5" />
            <span className="text-label-md font-label-md">Academic Record</span>
          </Link>
          <Link
            className="flex items-center gap-3 text-secondary hover:bg-surface-variant hover:text-on-surface-variant rounded-lg px-4 py-3 hover:bg-surface-container-high transition-colors duration-200"
            href="#"
          >
            <Calendar className="w-5 h-5" />
            <span className="text-label-md font-label-md">Course Schedule</span>
          </Link>
          <Link
            className="flex items-center gap-3 text-secondary hover:bg-surface-variant hover:text-on-surface-variant rounded-lg px-4 py-3 hover:bg-surface-container-high transition-colors duration-200"
            href="#"
          >
            <FlaskConical className="w-5 h-5" />
            <span className="text-label-md font-label-md">Research Tools</span>
          </Link>
          <Link
            className="flex items-center gap-3 text-secondary hover:bg-surface-variant hover:text-on-surface-variant rounded-lg px-4 py-3 hover:bg-surface-container-high transition-colors duration-200"
            href="#"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-label-md font-label-md">Support</span>
          </Link>
        </nav>
        <div className="mt-auto pt-6 flex flex-col gap-2 border-t border-outline-variant">
          <button className="w-full bg-primary-container text-on-primary text-label-md font-label-md py-3 rounded-lg hover:opacity-90 active:scale-95 transition-all mb-4">
            New Inquiry
          </button>
          <Link
            className="flex items-center gap-3 text-secondary hover:bg-surface-variant hover:text-on-surface-variant rounded-lg px-4 py-3 hover:bg-surface-container-high transition-colors duration-200"
            href="#"
          >
            <Info className="w-5 h-5" />
            <span className="text-label-md font-label-md">Help Center</span>
          </Link>
          <Link
            className="flex items-center gap-3 text-secondary hover:bg-surface-variant hover:text-on-surface-variant rounded-lg px-4 py-3 hover:bg-surface-container-high transition-colors duration-200"
            href="#"
          >
            <Mail className="w-5 h-5" />
            <span className="text-label-md font-label-md">Contact Us</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Navigation Shell (Bottom Nav) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-outline-variant flex justify-around items-center h-16 z-50">
        <Link
          className="flex flex-col items-center gap-1 text-primary"
          href="/profile"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
        <Link
          className="flex flex-col items-center gap-1 text-secondary"
          href="/dashboard"
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-medium">Dashboard</span>
        </Link>
        <Link
          className="flex flex-col items-center gap-1 text-secondary"
          href="#"
        >
          <GraduationCap className="w-5 h-5" />
          <span className="text-[10px] font-medium">Academic</span>
        </Link>
        <Link
          className="flex flex-col items-center gap-1 text-secondary"
          href="#"
        >
          <Settings className="w-5 h-5" />
          <span className="text-[10px] font-medium">Settings</span>
        </Link>
      </nav>
    </>
  );
}

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-on-surface">
      <ProfileSidebar />
      <div className="lg:ml-64 min-h-screen flex flex-col">{children}</div>
    </div>
  );
}
