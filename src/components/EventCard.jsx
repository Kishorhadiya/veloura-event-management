import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Bookmark, ArrowRight, Ticket } from "lucide-react";
import { toast } from "react-toastify";

export function EventCard({ event, onRemoveFavorite, showRemoveBtn = false }) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    try {
      const favs = JSON.parse(localStorage.getItem("event_favorites") || "[]");
      setIsSaved(favs.includes(event?.id));
    } catch {
      setIsSaved(false);
    }
  }, [event?.id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const favs = JSON.parse(localStorage.getItem("event_favorites") || "[]");
      let updated;
      if (favs.includes(event.id)) {
        updated = favs.filter((id) => id !== event.id);
        setIsSaved(false);
        toast.info(`Removed "${event.title}" from saved events.`);
      } else {
        updated = [...favs, event.id];
        setIsSaved(true);
        toast.success(`Saved "${event.title}" to your wishlist!`);
      }
      localStorage.setItem("event_favorites", JSON.stringify(updated));
      window.dispatchEvent(new Event("favoritesUpdated"));

      if (onRemoveFavorite) {
        onRemoveFavorite(event.id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!event) return null;

  // Extract month and day
  const dateObj = new Date(event.date || Date.now());
  const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const displayMonth = event.displayDate?.month || monthNames[dateObj.getMonth()] || "OCT";
  const displayDay = event.displayDate?.day || dateObj.getDate() || "15";

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_35px_rgba(126,34,206,0.14)] border border-slate-100 transition-all duration-300 flex flex-col h-full group hover:-translate-y-1">
      
      {/* Event Image Banner */}
      <Link to={`/Events/${event.id}`} className="relative h-48 sm:h-52 overflow-hidden block bg-slate-100">
        
        {/* City Badge Top-Left */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-extrabold tracking-wider px-3 py-1 rounded-full z-10 uppercase flex items-center gap-1 border border-white/20">
          <MapPin size={10} className="text-pink-400" />
          <span>{event.city || "Gujarat"}</span>
        </div>

        {/* FREE / PRICE BADGE Top-Right */}
        {event.isFree || event.price === 0 ? (
          <div className="absolute top-0 right-0 bg-[#ff1e1e] text-white text-[11px] font-black tracking-wider px-3.5 py-1 rounded-bl-xl shadow-md z-10 uppercase">
            FREE ENTRY
          </div>
        ) : (
          <div className="absolute top-0 right-0 bg-[#ff1e6f] text-white text-[11px] font-black tracking-wider px-3.5 py-1 rounded-bl-xl shadow-md z-10 uppercase">
            {event.tiers?.[0]?.label || `Rs. ${event.price}`}
          </div>
        )}

        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop";
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        
        <div className="flex items-start gap-3.5">
          {/* Date Badge */}
          <div className="flex flex-col items-center justify-center shrink-0 min-w-[46px] bg-purple-50/70 border border-purple-100 rounded-2xl py-1 px-1.5">
            <span className="text-[10px] font-extrabold text-purple-700 tracking-wider">
              {displayMonth}
            </span>
            <span className="text-xl font-black text-slate-900 leading-none mt-0.5">
              {displayDay}
            </span>
          </div>

          {/* Title and Subtitle/Tags */}
          <div className="flex-1 min-w-0">
            <Link to={`/Events/${event.id}`}>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition-colors line-clamp-2 leading-snug">
                {event.title}
              </h3>
            </Link>

            {event.subtitle && (
              <p className="text-xs font-semibold text-slate-500 mt-1 line-clamp-1">
                {event.subtitle}
              </p>
            )}

            {/* Bullet Tags */}
            {event.tags && event.tags.length > 0 ? (
              <div className="mt-2 space-y-0.5">
                {event.tags.slice(0, 2).map((tag, idx) => (
                  <p key={idx} className="text-[11px] text-slate-500 font-medium line-clamp-1">
                    {tag}
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                {event.summary || "Join us for an electrifying event experience with passes & entry."}
              </p>
            )}
          </div>
        </div>

        {/* Footer Row: Location, Bookmark, and Register CTA */}
        <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium truncate flex-1 min-w-0">
            <MapPin size={13} className="text-slate-400 shrink-0" />
            <span className="truncate">{event.location || event.city || "Ahmedabad"}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {showRemoveBtn ? (
              <button
                onClick={toggleFavorite}
                className="bg-slate-100 hover:bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-xs font-bold transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                title="Remove from saved events"
              >
                <span>🗑️</span> Remove
              </button>
            ) : (
              <button
                onClick={toggleFavorite}
                className="text-slate-400 hover:text-purple-600 transition-colors p-1.5 rounded-full hover:bg-purple-50 cursor-pointer"
                title={isSaved ? "Remove bookmark" : "Bookmark this event"}
                aria-label="Save event"
              >
                <Bookmark
                  size={16}
                  className={isSaved ? "fill-purple-600 text-purple-600" : "text-slate-400"}
                />
              </button>
            )}

            {/* Direct Register / Book Button */}
            <Link
              to={`/Events/${event.id}/book`}
              className="bg-[#ff1e6f] hover:bg-[#e0155d] text-white text-xs font-bold py-1.5 px-3.5 rounded-full shadow-sm hover:shadow transition-all flex items-center gap-1 cursor-pointer"
              title="Register for this event"
            >
              <span>Book</span>
              <ArrowRight size={12} />
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default EventCard;
