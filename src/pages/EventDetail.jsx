import React, { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";
import EventCard from "../components/EventCard";
import { MapPin, Calendar, Ticket, ArrowLeft, Bookmark, Share2 } from "lucide-react";
import { toast } from "react-toastify";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events } = useContext(EventContext);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const event = events.find((e) => e.id === id) || events[0];

  useEffect(() => {
    if (!event) return;
    try {
      const favs = JSON.parse(localStorage.getItem("event_favorites") || "[]");
      setIsSaved(favs.includes(event.id));
    } catch {
      setIsSaved(false);
    }
  }, [event]);

  if (!event) {
    return (
      <div className="min-h-screen bg-[#fcfbfe] flex items-center justify-center pt-24 pb-12 px-6 text-center">
        <div className="bg-white rounded-3xl p-10 shadow-lg max-w-md">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Event Not Found</h2>
          <p className="text-xs text-slate-500 mb-6">The event you are looking for does not exist or has concluded.</p>
          <Link to="/Events" className="btn-pink text-xs">
            Back to All Events
          </Link>
        </div>
      </div>
    );
  }

  const toggleFavorite = () => {
    try {
      const favs = JSON.parse(localStorage.getItem("event_favorites") || "[]");
      let updated;
      if (favs.includes(event.id)) {
        updated = favs.filter((i) => i !== event.id);
        setIsSaved(false);
        toast.info("Removed from saved events.");
      } else {
        updated = [...favs, event.id];
        setIsSaved(true);
        toast.success("Saved to your wishlist!");
      }
      localStorage.setItem("event_favorites", JSON.stringify(updated));
      window.dispatchEvent(new Event("favoritesUpdated"));
    } catch (e) {
      console.error(e);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: `Check out ${event.title} in ${event.city || "Colombo"}!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Event link copied to clipboard!");
    }
  };

  // Popular / Related Events
  const popularEvents = events.filter((e) => e.id !== event.id).slice(0, 3);

  const formattedDate = new Date(event.date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).replace(/\//g, ".");

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-24">
      
      {/* 1. Top Split Hero Banner matching one-event.jpg */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-32 pb-16 px-4 sm:px-6 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Back Link & Action Bar */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-xs font-bold text-purple-200 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} /> Back to Events
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Share event"
              >
                <Share2 size={16} />
              </button>
              <button
                onClick={toggleFavorite}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                title={isSaved ? "Saved" : "Save event"}
              >
                <Bookmark size={16} className={isSaved ? "fill-pink-500 text-pink-500" : ""} />
              </button>
            </div>
          </div>

          {/* Split Banner Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-black/40 border border-white/10 shadow-2xl backdrop-blur-md">
            
            {/* Left Column: Big Graphic Image Poster */}
            <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[420px] bg-slate-900 overflow-hidden flex flex-col justify-end p-8">
              <img
                src={event.image}
                alt={event.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Free or Price Badge in bottom-left */}
              <div className="relative z-10 inline-block">
                {event.isFree || event.price === 0 ? (
                  <span className="bg-[#6b21a8] text-white text-base font-black px-6 py-2 rounded-xl shadow-lg uppercase tracking-wider inline-block">
                    FREE
                  </span>
                ) : (
                  <span className="bg-[#ff1e6f] text-white text-base font-black px-6 py-2 rounded-xl shadow-lg uppercase tracking-wider inline-block">
                    Rs. {event.price}
                  </span>
                )}
              </div>
            </div>

            {/* Right Column: Title, Subtitle, Details & CTAs */}
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between bg-gradient-to-b from-purple-900/60 to-purple-950/80 backdrop-blur-md">
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                    {event.title}
                  </h1>
                  <h2 className="text-lg sm:text-xl font-bold text-pink-300 mt-1">
                    {event.subtitle || event.category}
                  </h2>
                </div>

                <p className="text-sm text-purple-100/90 leading-relaxed font-normal">
                  {event.summary || event.description}
                </p>

                {/* Key Meta Details */}
                <div className="space-y-2.5 pt-2 text-sm font-semibold text-white">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">📍</span>
                    <span>Location: {event.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">📅</span>
                    <span>Date: {formattedDate} ({event.time || "Full Day"})</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">🎟️</span>
                    <span>
                      Entry: {event.isFree || event.price === 0 ? "Absolutely FREE for all!" : `Passes from Rs. ${event.price}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-8">
                <Link
                  to={`/Events/${event.id}/book`}
                  className="btn-pink text-sm cursor-pointer"
                >
                  Book Event
                </Link>
                <a
                  href="#more-details"
                  className="btn-white-outline text-sm cursor-pointer"
                >
                  Learn More
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 2. More Details Section matching one-event.jpg */}
      <section id="more-details" className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            More Details
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            {event.description ||
              "Whether you're an arts lover, tech enthusiast, or looking for an unforgettable weekend experience, this event delivers top-tier entertainment, immersive atmospheres, and vibrant community energy."}
          </p>

          <div className="pt-2 space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              🌟 What to Expect:
            </h3>

            <ul className="space-y-2.5 text-sm text-slate-600 pl-2">
              <li className="flex items-center gap-2">• 🌟 Premier Sound, Stage & Lighting Experience</li>
              <li className="flex items-center gap-2">• 🧠 Keynote Talks & Interactive Demonstrations</li>
              <li className="flex items-center gap-2">• 🍔 Gourmet Food Stalls & Refreshments</li>
              <li className="flex items-center gap-2">• 🌐 Networking with Like-minded Communities</li>
              <li className="flex items-center gap-2">• 🎟️ Instant Digital Pass & QR Validation</li>
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 text-sm font-semibold text-slate-800">
            <p className="text-purple-700">💡 Explore. Experience. Celebrate.</p>
            <p className="text-slate-500 font-normal mt-1">
              Join us to create unforgettable memories together!
            </p>
          </div>

          {/* Organizer Info Box */}
          {event.organizer && (
            <div className="bg-purple-50/60 rounded-2xl p-5 border border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
              <div>
                <p className="text-xs text-purple-700 font-bold uppercase tracking-wider">Organized By</p>
                <p className="text-sm font-extrabold text-slate-900">{event.organizer}</p>
                {event.contact && <p className="text-xs text-slate-500 mt-0.5">Contact: {event.contact}</p>}
              </div>
              <Link
                to={`/Events/${event.id}/book`}
                className="btn-pink text-xs py-2 px-6 shrink-0 cursor-pointer"
              >
                Register Spot
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* 3. Populer Events Section matching one-event.jpg */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-block bg-purple-100/70 text-purple-900 font-black text-2xl sm:text-3xl px-8 py-2 rounded-2xl mb-2">
            Populer Events
          </div>
          <p className="text-xs text-slate-500 font-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {popularEvents.map((item) => (
            <EventCard key={item.id} event={item} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/Events" className="btn-purple-outline">
            Load More
          </Link>
        </div>
      </section>

    </div>
  );
}
