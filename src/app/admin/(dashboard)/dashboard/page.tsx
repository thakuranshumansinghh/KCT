"use client";

import { Users, BookOpen, Package, MessageSquare } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { label: "Total Applications", value: "124", icon: <MessageSquare className="text-brand-orange w-6 h-6" />, color: "bg-brand-orange/10" },
    { label: "Active Programs", value: "11", icon: <BookOpen className="text-brand-green w-6 h-6" />, color: "bg-brand-green/10" },
    { label: "Products", value: "11", icon: <Package className="text-amber-500 w-6 h-6" />, color: "bg-amber-500/10" },
    { label: "Total Students", value: "5,200", icon: <Users className="text-brand-blue w-6 h-6" />, color: "bg-brand-blue/10" }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-brand-blue mb-2">Welcome Back, Admin</h1>
        <p className="font-sans text-charcoal/70">Here is what's happening with Kavya Charitable Trust today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="font-sans text-sm text-charcoal/60 mb-1">{stat.label}</p>
              <h3 className="font-serif text-2xl font-bold text-charcoal">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-black/5 shadow-sm">
          <h3 className="font-serif text-xl font-bold text-brand-blue mb-6">Recent Applications</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-offwhite rounded-xl border border-black/5">
                <div>
                  <h4 className="font-sans font-semibold text-charcoal">Applicant Name {i}</h4>
                  <p className="font-sans text-sm text-charcoal/60">Applied for 10-Day Training</p>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">Pending</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-black/5 shadow-sm">
          <h3 className="font-serif text-xl font-bold text-brand-blue mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-offwhite hover:bg-brand-blue/5 border border-black/5 rounded-xl font-sans font-medium text-left transition-colors text-brand-blue flex flex-col gap-2">
              <BookOpen className="w-5 h-5" />
              Add New Program
            </button>
            <button className="p-4 bg-offwhite hover:bg-brand-blue/5 border border-black/5 rounded-xl font-sans font-medium text-left transition-colors text-brand-blue flex flex-col gap-2">
              <Package className="w-5 h-5" />
              Add Product
            </button>
            <button className="p-4 bg-offwhite hover:bg-brand-blue/5 border border-black/5 rounded-xl font-sans font-medium text-left transition-colors text-brand-blue flex flex-col gap-2">
              <ImageIcon className="w-5 h-5" />
              Upload Gallery Photo
            </button>
            <button className="p-4 bg-offwhite hover:bg-brand-blue/5 border border-black/5 rounded-xl font-sans font-medium text-left transition-colors text-brand-blue flex flex-col gap-2">
              <MessageSquare className="w-5 h-5" />
              View Messages
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Just mocking the icon that wasn't imported at top
function ImageIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
}
