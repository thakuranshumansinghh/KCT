import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Image as ImageIcon, MessageSquare, BookOpen, Settings, LogOut, Package } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // If we are at the login page, don't wrap with dashboard layout
  // But this layout wraps all /admin routes. We should check the pathname,
  // however we can't easily do that in a Server Component layout without headers hack.
  // Instead, the best practice is to put the dashboard under /admin/dashboard
  
  return (
    <div className="min-h-screen bg-offwhite flex text-charcoal">
      <div className="w-64 bg-white border-r border-black/5 flex flex-col hidden md:flex">
        <div className="h-20 flex items-center px-8 border-b border-black/5">
          <h2 className="font-serif text-xl font-bold text-brand-blue">Admin Panel</h2>
        </div>
        <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm font-sans font-medium text-charcoal/70 hover:bg-offwhite rounded-xl transition-colors">
            <LayoutDashboard className="w-5 h-5 text-brand-blue" />
            Dashboard Overview
          </Link>
          <Link href="/admin/applications" className="flex items-center gap-3 px-4 py-3 text-sm font-sans font-medium text-charcoal/70 hover:bg-offwhite rounded-xl transition-colors">
            <MessageSquare className="w-5 h-5 text-brand-orange" />
            Applications
          </Link>
          <Link href="/admin/programs" className="flex items-center gap-3 px-4 py-3 text-sm font-sans font-medium text-charcoal/70 hover:bg-offwhite rounded-xl transition-colors">
            <BookOpen className="w-5 h-5 text-brand-green" />
            Programs
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 text-sm font-sans font-medium text-charcoal/70 hover:bg-offwhite rounded-xl transition-colors">
            <Package className="w-5 h-5 text-amber-500" />
            Products
          </Link>
          <Link href="/admin/gallery" className="flex items-center gap-3 px-4 py-3 text-sm font-sans font-medium text-charcoal/70 hover:bg-offwhite rounded-xl transition-colors">
            <ImageIcon className="w-5 h-5 text-purple-500" />
            Gallery
          </Link>
        </nav>
        <div className="p-4 border-t border-black/5">
           <button className="flex items-center gap-3 px-4 py-3 text-sm font-sans font-medium text-red-600 hover:bg-red-50 w-full rounded-xl transition-colors">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-20 bg-white border-b border-black/5 flex items-center justify-between px-8">
           <h3 className="font-sans font-semibold text-lg">Kavya Charitable Trust</h3>
           <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center font-serif font-bold">
             A
           </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
