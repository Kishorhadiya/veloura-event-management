import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import { toast } from "react-toastify";
import UniLogo from "../components/UniLogo";
import { citiesList } from "../data/eventsData";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    city: "Ahmedabad",
    email: "",
    password: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
      toast.warning("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    const success = await register(formData.name, formData.email, formData.password, {
      city: formData.city
    });
    setSubmitting(false);
    if (success) {
      toast.success("Account created successfully! Welcome to FestiveFlow.");
      setTimeout(() => {
        navigate("/Dashboard");
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] flex items-center justify-center pt-24 pb-12 px-6 relative overflow-hidden">
      
      {/* Background Graphic Overlay */}
      <div 
        className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none mix-blend-screen"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
        }}
      />

      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/20 relative z-10 text-slate-800 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="flex justify-center">
            <UniLogo light={false} size="lg" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Create Account
          </h2>
          <p className="text-xs text-slate-500">
            Join the premier event and live experiences platform
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Kasun Perera"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              City / Location
            </label>
            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all cursor-pointer"
            >
              {citiesList.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="e.g. kasun@uom.lk"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
              required
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="btn-pink w-full py-3.5 text-sm font-black shadow-lg disabled:opacity-50 cursor-pointer"
            >
              {submitting ? "Creating Account…" : "Create Account"}
            </button>
          </div>
        </form>

        <div className="text-center pt-6 text-xs text-slate-500 font-medium">
          Already have an account?{" "}
          <Link to="/Login" className="text-purple-700 font-extrabold hover:underline">
            Sign In
          </Link>
        </div>

      </div>
    </div>
  );
}
