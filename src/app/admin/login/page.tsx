"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    const res = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid credentials");
    } else {
      router.push("/admin/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-offwhite">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/5 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-serif text-2xl font-bold text-brand-blue mb-2">Kavya Trust Admin</h1>
          <p className="font-sans text-charcoal/60 text-sm">Secure Dashboard Access</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl font-sans text-sm border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="font-sans text-sm font-medium text-charcoal/80">Username</label>
            <input 
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-offwhite border border-black/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="font-sans text-sm font-medium text-charcoal/80">Password</label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-offwhite border border-black/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white font-sans font-semibold py-4 rounded-xl transition-colors mt-4"
          >
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
