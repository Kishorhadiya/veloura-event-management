import React, { useState, useEffect, useContext } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { EventContext } from "../context/EventContext";
import EventCard from "../components/EventCard";
import { ChevronDown, Search, X, Sparkles, MapPin, Calendar, Check, SlidersHorizontal } from "lucide-react";
import { citiesList } from "../data/eventsData";

export default function Events() {
  const { events } = useContext(EventContext);
  const [searchParams, setSearchParams] = useSearchParams();

  // URL query params
  const initialCategory = searchParams.get("category") || "all";
  const initialCity = searchParams.get("city") || "all";
  const initialSearch = searchParams.get("search") || "";
  const initialMonth = searchParams.get("month") || "all";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedWeekday, setSelectedWeekday] = useState("all");
  const [selectedPopularity, setSelectedPopularity] = useState("all");
  const [selectedSort, setSelectedSort] = useState("latest");
  const [visibleCount, setVisibleCount] = useState(9);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Synchronize state with URL param changes
  useEffect(() => {
    if (searchParams.get("search") !== null) {
      setSearchQuery(searchParams.get("search") || "");
    }
    if (searchParams.get("city") !== null) {
      setSelectedCity(searchParams.get("city") || "all");
    }
  }, [searchParams]);

  // Handle City Change (Updates state + URL searchParams)
  const handleCitySelect = (city) => {
    setSelectedCity(city);
    const newParams = new URLSearchParams(searchParams);
    if (city === "all") {
      newParams.delete("city");
    } else {
      newParams.set("city", city);
    }
    setSearchParams(newParams);
  };

  // Handle explicit search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (searchQuery.trim()) {
      newParams.set("search", searchQuery.trim());
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("search");
    setSearchParams(newParams);
  };

  // Filter list
  const getFilteredEvents = () => {
    let list = [...events];

    // Search query takes top priority if user types an event name or keyword
    const q = searchQuery.trim().toLowerCase();

    if (q !== "") {
      list = list.filter((e) => {
        const titleMatch = e.title?.toLowerCase().includes(q);
        const subtitleMatch = e.subtitle?.toLowerCase().includes(q);
        const tagLineMatch = e.tagLine?.toLowerCase().includes(q);
        const summaryMatch = e.summary?.toLowerCase().includes(q);
        const descMatch = e.description?.toLowerCase().includes(q);
        const categoryMatch = e.category?.toLowerCase().includes(q);
        const organizerMatch = e.organizer?.toLowerCase().includes(q);
        const cityMatch = e.city?.toLowerCase().includes(q);
        const locationMatch = e.location?.toLowerCase().includes(q);
        const tagsMatch = Array.isArray(e.tags) ? e.tags.some((t) => t.toLowerCase().includes(q)) : false;

        return (
          titleMatch ||
          subtitleMatch ||
          tagLineMatch ||
          summaryMatch ||
          descMatch ||
          categoryMatch ||
          organizerMatch ||
          cityMatch ||
          locationMatch ||
          tagsMatch
        );
      });
    }

    // Category filter (applied if set and not searching broadly by title, or if category matches)
    if (initialCategory !== "all" && q === "") {
      list = list.filter(
        (e) => e.category?.toLowerCase() === initialCategory.toLowerCase()
      );
    }

    // Month filter from search params
    if (initialMonth !== "all" && initialMonth !== "" && q === "") {
      list = list.filter((e) => {
        const d = new Date(e.date);
        const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        return (
          e.displayDate?.month?.toUpperCase() === initialMonth.toUpperCase() ||
          monthNames[d.getMonth()] === initialMonth.toUpperCase()
        );
      });
    }

    // City / Location filter (only apply if city filter active AND search didn't target a specific title directly, or matching city)
    if (selectedCity !== "all") {
      const cityFiltered = list.filter(
        (e) =>
          e.city?.toLowerCase() === selectedCity.toLowerCase() ||
          e.location?.toLowerCase().includes(selectedCity.toLowerCase())
      );
      // If city filtering returns results, use it; if user searched by specific name, retain matches
      if (cityFiltered.length > 0 || q === "") {
        list = cityFiltered;
      }
    }

    // Price
    if (selectedPrice === "free") {
      list = list.filter((e) => e.isFree || e.price === 0);
    } else if (selectedPrice === "paid") {
      list = list.filter((e) => !e.isFree && e.price > 0);
    } else if (selectedPrice === "under-2000") {
      list = list.filter((e) => e.price > 0 && e.price <= 2000);
    }

    // Weekdays vs Weekends
    if (selectedWeekday === "mon-fri") {
      list = list.filter((e) => e.isWeekday);
    } else if (selectedWeekday === "weekend") {
      list = list.filter((e) => !e.isWeekday);
    }

    // Popularity
    if (selectedPopularity === "popular") {
      list = list.filter((e) => e.isPopular || e.rating >= 4.9);
    }

    // Sort order
    if (selectedSort === "latest") {
      list = list.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (selectedSort === "oldest") {
      list = list.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    return list;
  };

  const filtered = getFilteredEvents();

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 6);
      setLoadingMore(false);
    }, 400);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCity("all");
    setSelectedPrice("all");
    setSelectedWeekday("all");
    setSelectedPopularity("all");
    setSelectedSort("latest");
    setSearchParams({});
  };

  const hasFilters =
    searchQuery.trim() !== "" ||
    selectedCity !== "all" ||
    selectedPrice !== "all" ||
    selectedWeekday !== "all" ||
    selectedPopularity !== "all" ||
    initialCategory !== "all" ||
    initialMonth !== "all";

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-24">
      
      {/* 1. Purple Header Banner with Crowd Silhouettes */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-36 pb-20 px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold text-pink-300 border border-white/15">
            <MapPin size={13} className="text-pink-400" />
            <span>Discover Gujarat Events & Register Passes</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            {selectedCity === "all" ? "All Events Across Gujarat" : `Live Events in ${selectedCity}`}
          </h1>
          <p className="text-sm sm:text-base text-purple-200/90 max-w-lg mx-auto font-medium">
            Explore live concerts, Garba celebrations, tech conclaves, and cultural summits. Select your city below to register.
          </p>
        </div>

        {/* Filter Bar Floating Controls */}
        <div className="max-w-5xl mx-auto mt-10 relative z-20">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-2.5 sm:px-6 shadow-xl border border-purple-200/50 flex flex-wrap items-center justify-center gap-3 text-slate-800">
            
            {/* Weekdays Dropdown */}
            <div className="relative">
              <select
                value={selectedWeekday}
                onChange={(e) => setSelectedWeekday(e.target.value)}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold py-2 pl-4 pr-8 rounded-full outline-none cursor-pointer appearance-none text-slate-700 transition-colors"
              >
                <option value="all">All Days</option>
                <option value="mon-fri">Mon - Fri</option>
                <option value="weekend">Weekends</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Popular Dropdown */}
            <div className="relative">
              <select
                value={selectedPopularity}
                onChange={(e) => setSelectedPopularity(e.target.value)}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold py-2 pl-4 pr-8 rounded-full outline-none cursor-pointer appearance-none text-slate-700 transition-colors"
              >
                <option value="all">Popularity</option>
                <option value="popular">Most Popular</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Latest Dropdown */}
            <div className="relative">
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold py-2 pl-4 pr-8 rounded-full outline-none cursor-pointer appearance-none text-slate-700 transition-colors"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest First</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* City Dropdown */}
            <div className="relative">
              <select
                value={selectedCity}
                onChange={(e) => handleCitySelect(e.target.value)}
                className="bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-900 text-xs font-black py-2 pl-4 pr-8 rounded-full outline-none cursor-pointer appearance-none transition-colors max-w-[150px] truncate"
              >
                <option value="all">📍 All Cities</option>
                {citiesList.map((city) => (
                  <option key={city} value={city}>📍 {city}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-600 pointer-events-none" />
            </div>

            {/* Price Dropdown */}
            <div className="relative">
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold py-2 pl-4 pr-8 rounded-full outline-none cursor-pointer appearance-none text-slate-700 transition-colors"
              >
                <option value="all">Price</option>
                <option value="free">FREE Entry</option>
                <option value="paid">Paid Passes</option>
                <option value="under-2000">Under Rs. 2000</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Search Form with Search Button */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center min-w-[200px]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search event, artist..."
                className="bg-slate-50 border border-slate-200 text-xs font-medium py-2 pl-8 pr-16 rounded-full outline-none text-slate-700 w-full focus:bg-white focus:border-purple-500"
              />
              <Search size={14} className="absolute left-3 text-slate-400 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-9 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                  title="Clear search"
                >
                  <X size={12} />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1 bg-purple-700 hover:bg-purple-800 text-white p-1.5 rounded-full text-xs cursor-pointer shadow-sm transition-all"
                title="Click to Search"
              >
                <Search size={12} />
              </button>
            </form>

            {/* Reset */}
            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-bold text-rose-500 hover:text-rose-700 px-3 py-1.5 rounded-full hover:bg-rose-50 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <X size={13} /> Clear
              </button>
            )}

          </div>
        </div>
      </section>

      {/* 2. Interactive City Selection Pills Bar (Horizontal Tabs) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-3 sm:p-4">
          <div className="flex items-center gap-2 mb-2 px-1">
            <MapPin size={15} className="text-purple-600 shrink-0" />
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Select City to Filter Events:
            </span>
            <span className="text-[11px] font-bold text-slate-400">
              ({filtered.length} {filtered.length === 1 ? "Event" : "Events"} Found)
            </span>
          </div>

          {/* Horizontal Scrolling City Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-purple-200">
            {/* All Cities Pill */}
            <button
              onClick={() => handleCitySelect("all")}
              className={`shrink-0 text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedCity === "all"
                  ? "bg-purple-700 text-white shadow-md shadow-purple-600/30 scale-105"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <span>🌍 All Cities</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                selectedCity === "all" ? "bg-white/20 text-white" : "bg-slate-200 text-slate-700"
              }`}>
                {events.length}
              </span>
            </button>

            {/* Gujarat Cities */}
            {citiesList.map((city) => {
              const count = events.filter(
                (e) => e.city?.toLowerCase() === city.toLowerCase()
              ).length;
              const isSelected = selectedCity.toLowerCase() === city.toLowerCase();

              return (
                <button
                  key={city}
                  onClick={() => handleCitySelect(city)}
                  className={`shrink-0 text-xs font-bold px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-purple-700 text-white shadow-md shadow-purple-600/30 scale-105"
                      : "bg-slate-50 text-slate-700 hover:bg-purple-50 hover:text-purple-700 border border-slate-200/80"
                  }`}
                >
                  <span>📍 {city}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                    isSelected ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Events Card Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center max-w-md mx-auto shadow-md border border-slate-100">
            <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-4">
              <Sparkles size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Events Found in {selectedCity}</h3>
            <p className="text-xs text-slate-500 mb-6">
              We couldn't find any events matching your selected criteria. Try choosing another city or clearing your filters.
            </p>
            <button
              onClick={handleReset}
              className="btn-purple-outline text-xs py-2 px-6 cursor-pointer"
            >
              Show All Gujarat Events
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.slice(0, visibleCount).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            {/* Load More Button */}
            {visibleCount < filtered.length && (
              <div className="text-center pt-16">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="btn-purple-outline disabled:opacity-50 cursor-pointer"
                >
                  {loadingMore ? "Loading..." : "Load More Events"}
                </button>
              </div>
            )}
          </>
        )}
      </section>

    </div>
  );
}
