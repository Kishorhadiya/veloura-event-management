import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import useAuth from "../context/useAuth";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, User, LogOut, Heart, Calendar, Search } from "lucide-react";
import UniLogo from "./UniLogo";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/Login");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      navigate(`/Events?search=${encodeURIComponent(quickSearch.trim())}`);
    }
  };

  const navLinks = [
    { name: "Events", path: "/Events" },
    { name: "About", path: "/About" },
    { name: "Calendar", path: "/Dashboard?tab=calendar" },
    { name: "Contact", path: "/Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-purple-900/90 backdrop-blur-md shadow-lg border-b border-purple-800/40"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <UniLogo light={true} size="md" />

        {/* Center Search Bar (shown on desktop) */}
        <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
          <input
            type="text"
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            placeholder="Search events, universities..."
            className="w-72 bg-white/15 focus:bg-white/25 text-white placeholder-white/70 text-sm font-medium py-2 pl-9 pr-4 rounded-full border border-white/20 focus:border-white/50 outline-none transition-all"
          />
          <Search size={16} className="absolute left-3 text-white/70 pointer-events-none" />
        </form>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-semibold tracking-wide transition-colors ${
                location.pathname === link.path
                  ? "text-white font-bold underline underline-offset-8 decoration-2 decoration-pink-500"
                  : "text-purple-100 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side: Auth / Profile */}
        <div className="hidden md:flex items-center gap-4">
          {!user ? (
            <Link
              to="/Login"
              className="border-2 border-white text-white hover:bg-white hover:text-purple-900 text-sm font-bold py-1.5 px-6 rounded-full transition-all duration-200 shadow-sm"
            >
              Login
            </Link>
          ) : (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2.5 bg-white/15 hover:bg-white/25 border border-white/30 rounded-full py-1.5 pl-1.5 pr-4 transition-all"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-inner"
                  style={{
                    background:
                      user.avatarColor ||
                      "linear-gradient(135deg, #ff1e6f 0%, #a855f7 100%)",
                  }}
                >
                  {user.name ? user.name[0].toUpperCase() : "U"}
                </div>
                <span className="text-sm font-bold text-white">
                  {user.name?.split(" ")[0]}
                </span>
                <ChevronDown size={14} className="text-white/80" />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden py-2 text-slate-700 z-50"
                  >
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-bold text-purple-950 truncate">{user.email}</p>
                    </div>

                    <Link
                      to="/Dashboard"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      <User size={16} /> Profile Information
                    </Link>
                    <Link
                      to="/Dashboard?tab=history"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      <Calendar size={16} /> My Event History
                    </Link>
                    <Link
                      to="/Dashboard?tab=saved"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      <Heart size={16} /> My Saved Events
                    </Link>
                    <Link
                      to="/Dashboard?tab=calendar"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      <Calendar size={16} /> Event Calendar
                    </Link>

                    <div className="h-px bg-slate-100 my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left"
                    >
                      <LogOut size={16} /> Log Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-purple-950/95 backdrop-blur-2xl border-b border-purple-800 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              <form onSubmit={handleSearchSubmit} className="relative mb-2">
                <input
                  type="text"
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  placeholder="Search events..."
                  className="w-full bg-white/15 text-white placeholder-white/70 text-sm font-medium py-2.5 pl-10 pr-4 rounded-xl border border-white/20 outline-none"
                />
                <Search size={18} className="absolute left-3 top-3 text-white/70" />
              </form>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-lg font-bold ${
                    location.pathname === link.path ? "text-pink-400" : "text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="h-px bg-purple-800 my-2"></div>

              {!user ? (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/Login"
                    className="text-center border-2 border-white text-white font-bold py-2.5 rounded-full"
                  >
                    Login
                  </Link>
                  <Link
                    to="/Register"
                    className="text-center bg-[#ff1e6f] hover:bg-[#e0155d] text-white font-bold py-2.5 rounded-full shadow-lg"
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-3 text-white">
                  <Link to="/Dashboard" className="py-2 text-purple-200 hover:text-white">
                    Profile Information
                  </Link>
                  <Link to="/Dashboard?tab=history" className="py-2 text-purple-200 hover:text-white">
                    Event History
                  </Link>
                  <Link to="/Dashboard?tab=saved" className="py-2 text-purple-200 hover:text-white">
                    Saved Events
                  </Link>
                  <Link to="/Dashboard?tab=calendar" className="py-2 text-purple-200 hover:text-white">
                    Event Calendar
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-rose-400 text-left py-2 font-bold"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
