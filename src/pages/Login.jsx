import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import { toast } from "react-toastify";
import UniLogo from "../components/UniLogo";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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

    if (!formData.email.trim() || !formData.password.trim()) {
      toast.warning("Please enter both email and password.");
      return;
    }

    setSubmitting(true);
    const success = await login(formData.email, formData.password);
    setSubmitting(false);
    if (success) {
      navigate("/Dashboard");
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
            Welcome Back
          </h2>
          <p className="text-xs text-slate-500">
            Sign in to access your event passes and personalized dashboard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="e.g. alex@festiveflow.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 block">
                Password
              </label>
              <Link to="/Contact" className="text-[11px] font-bold text-purple-700 hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-pink w-full py-3.5 text-sm font-black shadow-lg disabled:opacity-50 cursor-pointer"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className="text-center pt-6 text-xs text-slate-500 font-medium">
          Don't have an account?{" "}
          <Link to="/Register" className="text-purple-700 font-extrabold hover:underline">
            Register Account
          </Link>
        </div>

      </div>
    </div>
  );
}