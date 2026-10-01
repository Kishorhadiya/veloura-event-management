import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star, Building2, ShieldCheck, Sparkles } from "lucide-react";
import { userReviews, contributorsList } from "../data/eventsData";

export default function About() {
  const [slideIndex, setSlideIndex] = useState(0);

  const prevReview = () => {
    setSlideIndex((prev) => (prev - 1 + userReviews.length) % userReviews.length);
  };

  const nextReview = () => {
    setSlideIndex((prev) => (prev + 1) % userReviews.length);
  };

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-24">
      
      {/* 1. Header Banner matching About Us.png */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-36 pb-20 px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            About Us
          </h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 space-y-20">
        
        {/* Intro Tagline */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
            Sri Lanka's ultimate platform for exploring all the exciting events happening across universities nationwide.
          </p>
        </div>

        {/* 2. What We Offer Section */}
        <div className="space-y-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              What We Offer
            </h2>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            
            {/* Free Events */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
              <div className="sm:col-span-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  Free Events:
                </h3>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Discover a wide variety of free events happening at universities across Sri Lanka, from academic seminars to fun social gatherings.
                </p>
              </div>
            </div>

            {/* Event Booking */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
              <div className="sm:col-span-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  Event Booking:
                </h3>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Reserve your spot for events directly through our platform. Whether it's a workshop, a guest lecture, or a social event, booking is quick and easy.
                </p>
              </div>
            </div>

            {/* Event Profile */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
              <div className="sm:col-span-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  Event Profile:
                </h3>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Create your profile to track events you've registered for, manage your bookings, and add your favorite events to keep them handy.
                </p>
              </div>
            </div>

            {/* Explore & Discover */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
              <div className="sm:col-span-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  Explore & Discover:
                </h3>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Browse through a diverse range of events, filter them by categories or dates, and never miss out on something interesting happening at your university or beyond.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Divider */}
        <div className="w-full max-w-md mx-auto h-0.5 bg-slate-200"></div>

        {/* 3. Our Contributors Section */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Contributors
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {contributorsList.map((cont, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-4 sm:px-6 sm:py-4 shadow-sm border border-slate-100 flex items-center gap-3 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">
                  🏛️
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{cont.name}</h4>
                  <p className="text-[10px] text-slate-500 font-medium">{cont.department}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full max-w-md mx-auto h-0.5 bg-slate-200"></div>

        {/* 4. Join With Us Section */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Join With Us
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              At FestiveFlow, we're more than just a group—we're a movement. Joining us means becoming a part of a passionate and vibrant community united by shared values and a vision for the future. Together, we strive to make an impact, drive innovation, and create opportunities that matter.
            </p>
          </div>

          {/* Testimonial Cards Slider with Arrows */}
          <div className="relative max-w-4xl mx-auto">
            
            <button
              onClick={prevReview}
              className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow-md border border-slate-200 flex items-center justify-center text-slate-700 hover:text-purple-700 transition-colors cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={nextReview}
              className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow-md border border-slate-200 flex items-center justify-center text-slate-700 hover:text-purple-700 transition-colors cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
              {userReviews.slice(0, 3).map((rev, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      className="w-10 h-10 rounded-full object-cover border border-purple-100"
                    />
                    <div>
                      <div className="flex items-center text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} size={12} className="fill-amber-400" />
                        ))}
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">{rev.name}</h4>
                      <p className="text-[9px] text-slate-400">{rev.date}</p>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Contact for Join Pink Button */}
          <div className="text-center pt-4">
            <Link
              to="/Contact"
              className="btn-pink px-10 py-3.5 text-xs font-black shadow-xl"
            >
              Contact for join
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}