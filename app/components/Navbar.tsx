"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, CheckSquare, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  
  // Hide navbar on auth pages
  if (pathname === "/login" || pathname === "/register" || pathname === "/admin/login") {
    return null;
  }

  const isAdminPath = pathname.startsWith("/admin");

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link href={isAdminPath ? "/admin" : "/todo"} className="flex items-center gap-2">
              <div className={`${isAdminPath ? "bg-indigo-600" : "bg-blue-600"} p-1.5 rounded-lg text-white`}>
                {isAdminPath ? <ShieldCheck className="w-5 h-5" /> : <CheckSquare className="w-5 h-5" />}
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                {isAdminPath ? "AdminPanel" : "DoIt"}
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {isAdminPath ? "ADMIN" : "USER"}
              </span>
              <span className="text-sm font-medium text-gray-800 hidden sm:block">
                {isAdminPath ? "Administrator" : "John Doe"}
              </span>
            </div>
            <Link 
              href={isAdminPath ? "/admin/login" : "/login"} 
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600 font-medium px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
