import React, { useState } from "react";
import { Link } from "react-router-dom";
import EventCard from "../EventCard";
import { ChevronDown, MapPin } from "lucide-react";
import { citiesList } from "../../data/eventsData";

export default function UpcomingEventsSection({ events = [] }) {
  const [selectedCity, setSelectedCity] = useState("all");
  const [dayFilter, setDayFilter] = useState("all");
  const [popularityFilter, setPopularityFilter] = useState("all");
  const [orderFilter, setOrderFilter] = useState("latest");

  // Top Gujarat cities for quick pills
  const quickCities = ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Bhavnagar"];

  // Filter logic
  let filtered = [...events];

  if (selectedCity !== "all") {
    filtered = filtered.filter(
      (e) =>
        e.city?.toLowerCase() === selectedCity.toLowerCase() ||
        e.location?.toLowerCase().includes(selectedCity.toLowerCase())
    );
  }

  if (dayFilter === "weekdays") {
    filtered = filtered.filter((e) => e.isWeekday);
  } else if (dayFilter === "weekend") {
    filtered = filtered.filter((e) => !e.isWeekday);
  }

  if (popularityFilter === "popular") {
    filtered = filtered.filter((e) => e.isPopular || e.rating >= 4.9);
  } else if (popularityFilter === "top-rated") {
    filtered = filtered.filter((e) => e.rating >= 4.9);
  }

  if (orderFilter === "latest") {
    filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (orderFilter === "oldest") {
    filtered = filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  // Display top 6
  const displayEvents = filtered.slice(0, 6);

  return (
    <section className="py-16 px-4 sm:px-6 relative bg-[#fcfbfe]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header with Bubble & Filter Dropdowns */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          
          {/* Left Title Bubble */}
          <div className="inline-block">
            <div className="bg-white rounded-r-full rounded-tl-full px-8 py-3.5 shadow-md border border-purple-100">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Upcoming Events
              </h2>
            </div>
          </div>

          {/* Right Filters */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* City Filter Dropdown */}
            <div className="relative">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-white border border-slate-200 text-purple-900 text-xs font-black py-2 px-4 pr-8 rounded-full outline-none shadow-sm cursor-pointer appearance-none hover:border-purple-300 transition-colors"
              >
                <option value="all">📍 All Gujarat Cities</option>
                {citiesList.map((c) => (
                  <option key={c} value={c}>📍 {c}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-600 pointer-events-none" />
            </div>

            {/* Weekdays Filter */}
            <div className="relative">
              <select
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 text-xs font-bold py-2 px-4 pr-8 rounded-full outline-none shadow-sm cursor-pointer appearance-none hover:border-purple-300 transition-colors"
              >
                <option value="all">Weekdays</option>
                <option value="weekdays">Mon - Fri</option>
                <option value="weekend">Weekends Only</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Popularity Filter */}
            <div className="relative">
              <select
                value={popularityFilter}
                onChange={(e) => setPopularityFilter(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 text-xs font-bold py-2 px-4 pr-8 rounded-full outline-none shadow-sm cursor-pointer appearance-none hover:border-purple-300 transition-colors"
              >
                <option value="all">Popular</option>
                <option value="popular">Most Popular</option>
                <option value="top-rated">Top Rated (5.0 ★)</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Order Filter */}
            <div className="relative">
              <select
                value={orderFilter}
                onChange={(e) => setOrderFilter(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 text-xs font-bold py-2 px-4 pr-8 rounded-full outline-none shadow-sm cursor-pointer appearance-none hover:border-purple-300 transition-colors"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Upcoming First</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

          </div>

        </div>

        {/* Quick City Pills Row */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <MapPin size={12} className="text-purple-600" /> City:
          </span>
          <button
            onClick={() => setSelectedCity("all")}
            className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all cursor-pointer shrink-0 ${
              selectedCity === "all"
                ? "bg-purple-700 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-purple-50"
            }`}
          >
            All Cities
          </button>
          {quickCities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all cursor-pointer shrink-0 ${
                selectedCity.toLowerCase() === city.toLowerCase()
                  ? "bg-purple-700 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-purple-50 hover:text-purple-700"
              }`}
            >
              📍 {city}
            </button>
          ))}
          <Link
            to="/Events"
            className="text-xs font-bold text-purple-700 hover:underline px-2 shrink-0"
          >
            More Cities →
          </Link>
        </div>

        {/* 3-Column Grid of Event Cards */}
        {displayEvents.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 max-w-md mx-auto">
            <p className="text-sm font-bold text-slate-700">No events found in {selectedCity}</p>
            <button
              onClick={() => setSelectedCity("all")}
              className="mt-3 text-xs font-bold text-purple-700 hover:underline"
            >
              Show all cities
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {displayEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}

        {/* See All Events Button */}
        <div className="text-center pt-4">
          <Link
            to={selectedCity !== "all" ? `/Events?city=${selectedCity}` : "/Events"}
            className="bg-white hover:bg-purple-700 text-purple-950 hover:text-white border-2 border-purple-900 text-xs font-extrabold py-3 px-8 rounded-full shadow-md transition-all duration-300 cursor-pointer inline-block"
          >
            {selectedCity !== "all" ? `View All ${selectedCity} Events` : "See All Events"}
          </Link>
        </div>

      </div>
    </section>
  );
}
