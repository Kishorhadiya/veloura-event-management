import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import UniLogo from "./UniLogo";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.warning("Please enter a valid email address.");
      return;
    }
    toast.success("Thank you for subscribing to FestiveFlow updates!");
    setEmail("");
  };

  return (
    <footer className="bg-[#0b0742] text-slate-300 pt-16 pb-8 border-t border-purple-900/40 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          
          {/* Brand & About Column */}
          <div className="lg:col-span-4 space-y-5">
            <UniLogo light={true} size="lg" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              FestiveFlow is Gujarat's premier event ticketing and live experiences platform that allows anyone to discover, book, host and attend events that create unforgettable memories.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#3b5998] hover:bg-[#2d4373] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-md"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#1da1f2] hover:bg-[#0c85d0] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-md"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#0077b5] hover:bg-[#005582] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-md"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Plan Events Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide">Plan Events</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/create-event" className="hover:text-pink-400 transition-colors">
                  Create and Set Up
                </Link>
              </li>
              <li>
                <Link to="/Events" className="hover:text-pink-400 transition-colors">
                  Sell Tickets
                </Link>
              </li>
              <li>
                <Link to="/Events" className="hover:text-pink-400 transition-colors">
                  Online RSVP
                </Link>
              </li>
              <li>
                <Link to="/Events" className="hover:text-pink-400 transition-colors">
                  Live Events
                </Link>
              </li>
            </ul>
          </div>

          {/* FestiveFlow Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide">FestiveFlow</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/About" className="hover:text-pink-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/About" className="hover:text-pink-400 transition-colors">
                  Press
                </Link>
              </li>
              <li>
                <Link to="/Contact" className="hover:text-pink-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/Contact" className="hover:text-pink-400 transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/About" className="hover:text-pink-400 transition-colors">
                  How it Works
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-pink-400 transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-pink-400 transition-colors">
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide">Stay In The Loop</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Join our mailing list to stay in the loop with our newest live concerts, conferences, and festivals.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-3">
              <div className="bg-white rounded-full p-1.5 flex items-center shadow-lg border border-purple-200">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address.."
                  className="bg-transparent text-slate-800 placeholder-slate-400 text-xs font-medium px-4 py-2 w-full outline-none"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#ff1e6f] hover:bg-[#e0155d] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all shrink-0 cursor-pointer shadow-md"
                >
                  Subscribe Now
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-purple-900/60 text-center">
          <p className="text-xs text-slate-400 font-medium">
            Copyright © 2026 FestiveFlow Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
