import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Calendar, MapPin, Search } from "lucide-react";
import { citiesList } from "../../data/eventsData";

export default function HeroSection({ featuredEvents = [] }) {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Search filter bar states
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [eventKeyword, setEventKeyword] = useState("");

  const slides = featuredEvents.length > 0 ? featuredEvents : [
    {
      id: "sabarmati-musical-fiesta-2025",
      title: "Sabarmati Riverfront Live Music Fiesta",
      location: "Riverfront Event Centre, Ahmedabad",
      description: "A signature music festival featuring premier acoustic bands and Bollywood singers by the riverfront.",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "united-way-garba-vadodara",
      title: "United Heritage Mega Garba & Raas",
      location: "Laxmi Vilas Palace Grounds, Vadodara",
      description: "Dance under royal starlit skies in the Cultural Capital of Gujarat with live traditional orchestras.",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "gift-city-fintech-summit-2025",
      title: "GIFT City Global FinTech & AI Summit",
      location: "Mahatma Mandir, Gandhinagar",
      description: "Where global financial innovators and technology pioneers unite in India's premier smart financial city.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  // Auto slide rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedMonth) params.set("month", selectedMonth);
    if (selectedCity) params.set("city", selectedCity);
    if (eventKeyword) params.set("search", eventKeyword);
    navigate(`/Events?${params.toString()}`);
  };

  const active = slides[currentSlide] || slides[0];

  return (
    <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-32 pb-16 px-4 sm:px-6 overflow-hidden">
      
      {/* Background Crowd Graphic Overlay */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Hero Card Container */}
        <div className="relative rounded-3xl overflow-hidden bg-black/30 border border-white/10 shadow-2xl backdrop-blur-md mb-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] lg:min-h-[420px]">
            
            {/* Left Column: Featured Event Slide */}
            <div className="lg:col-span-7 relative p-8 sm:p-12 flex flex-col justify-between overflow-hidden">
              
              {/* Background Slide Image with Dark Gradient */}
              <div className="absolute inset-0 z-0">
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full h-full object-cover opacity-50 transform scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 via-purple-900/80 to-transparent" />
              </div>

              {/* Slider Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
                aria-label="Previous event"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
                aria-label="Next event"
              >
                <ChevronRight size={20} />
              </button>

              {/* Slide Content */}
              <div className="relative z-10 space-y-3 max-w-md my-auto pl-4">
                <span className="inline-block bg-pink-500/20 text-pink-300 text-[11px] font-extrabold px-3 py-1 rounded-full border border-pink-500/30">
                  Featured Event
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  {active.title}
                </h2>
                <p className="text-xs font-semibold text-purple-200 flex items-center gap-1.5">
                  <MapPin size={14} className="text-pink-400" />
                  {active.location}
                </p>
                <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                  {active.description}
                </p>
                <div className="pt-3">
                  <Link
                    to={`/Events/${active.id}`}
                    className="inline-block border border-white/80 hover:bg-white hover:text-purple-950 text-white text-xs font-bold py-2 px-6 rounded-full transition-all cursor-pointer"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Pagination Dots */}
              <div className="relative z-10 flex items-center gap-1.5 pt-4 pl-4">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === currentSlide ? "w-6 bg-white" : "w-1.5 bg-white/40"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

            </div>

            {/* Right Column: Veloura Events Heading & Intro */}
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center bg-purple-950/60 backdrop-blur-sm border-t lg:border-t-0 lg:border-l border-white/10">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
                FestiveFlow Gujarat
              </h1>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed font-normal mb-8">
                Discover and book tickets for live concerts, Garba fests, tech summits, stand-up comedy, and food festivals across Ahmedabad, Surat, Vadodara, Rajkot, and all of Gujarat!
              </p>
              <div>
                <Link
                  to="/About"
                  className="bg-[#ff1e6f] hover:bg-[#e0155d] text-white text-sm font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-pink-500/40 transition-all inline-block text-center cursor-pointer"
                >
                  About Us
                </Link>
              </div>
            </div>

          </div>

        </div>

        {/* Floating Search & Filter Bar */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_15px_35px_rgba(0,0,0,0.15)] p-4 sm:p-6 text-slate-800">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            
            {/* 1. Date / Month Filter */}
            <div className="space-y-1.5 border-b md:border-b-0 md:border-r border-slate-100 pb-3 md:pb-0 md:pr-4">
              <label className="text-xs font-bold text-slate-900 block">Date:</label>
              <div className="relative flex items-center">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer pr-8"
                >
                  <option value="">Select Event Month</option>
                  <option value="JAN">January</option>
                  <option value="FEB">February</option>
                  <option value="MAR">March</option>
                  <option value="APR">April</option>
                  <option value="MAY">May</option>
                  <option value="JUN">June</option>
                  <option value="JUL">July</option>
                  <option value="AUG">August</option>
                  <option value="SEP">September</option>
                  <option value="OCT">October</option>
                  <option value="NOV">November</option>
                  <option value="DEC">December</option>
                </select>
                <Calendar size={18} className="absolute right-2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* 2. City / Location Filter */}
            <div className="space-y-1.5 border-b md:border-b-0 md:border-r border-slate-100 pb-3 md:pb-0 md:pr-4">
              <label className="text-xs font-bold text-slate-900 block">City / Location:</label>
              <div className="relative flex items-center">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer pr-8"
                >
                  <option value="">All Cities</option>
                  {citiesList.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <MapPin size={18} className="absolute right-2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* 3. Event Search & Submit */}
            <div className="space-y-1.5 flex items-center gap-2">
              <div className="flex-1 space-y-1.5">
                <label className="text-xs font-bold text-slate-900 block">Event:</label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={eventKeyword}
                    onChange={(e) => setEventKeyword(e.target.value)}
                    placeholder="Search by title or artist..."
                    className="w-full bg-transparent text-sm font-medium text-slate-600 outline-none pr-8"
                  />
                  <Search size={18} className="absolute right-2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <button
                type="submit"
                className="bg-purple-700 hover:bg-purple-800 text-white rounded-xl p-3 shadow-md transition-colors cursor-pointer shrink-0 mt-5"
                title="Search Events"
              >
                <Search size={18} />
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}