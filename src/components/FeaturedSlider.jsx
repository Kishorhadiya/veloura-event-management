import { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import { Icons } from "./Icons";
import SafeImage from "./SafeImage";

export const FeaturedSlider = ({ featuredEvents }) => {
  const slides = useMemo(
    () => (featuredEvents || []).filter((e) => e && e.id),
    [featuredEvents],
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoplayTimerRef = useRef(null);

  const totalSlides = slides.length;

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);
  };

  const stopAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [totalSlides]);

  const handlePrev = () => {
    stopAutoplay();
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    startAutoplay();
  };

  const handleNext = () => {
    stopAutoplay();
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    startAutoplay();
  };

  const handleDotClick = (idx) => {
    stopAutoplay();
    setCurrentIndex(idx);
    startAutoplay();
  };

  if (!slides.length) return null;

  return (
    <div className="featured-slider-container pulse-border-gold" style={{ position: "relative", background: "rgba(10, 14, 26, 0.4)", border: "1px solid rgba(212, 175, 55, 0.15)" }}>
      {/* Slide Track */}
      <div 
        className="slide-track" 
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((event) => (
          <div className="slide-item" key={`slide-${event.id}`}>
            <div className="slide-inner-card grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] min-h-[320px] md:min-h-[380px] rounded-[18px] overflow-hidden relative">
              
              {/* Image side */}
              <div className="relative min-h-[220px] md:min-h-[300px]">
                <SafeImage
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover absolute inset-0"
                />
                {/* Custom radial/linear dark overlays */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10, 14, 26, 0) 40%, rgba(10, 14, 26, 0.95) 95%), linear-gradient(to top, rgba(10, 14, 26, 0.7) 0%, transparent 40%)" }}></div>
                
                {/* Featured Badge */}
                <div style={{ position: "absolute", top: "24px", left: "24px", background: "linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)", color: "#030712", fontWeight: "800", fontSize: "11px", letterSpacing: "1.5px", padding: "6px 14px", borderRadius: "20px", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 4px 15px rgba(212, 175, 55, 0.4)" }}>
                  <Icons.Sparkles size={11} fill="#030712" />
                  <span>FEATURED VIP</span>
                </div>
              </div>

              {/* Details side */}
              <div style={{ padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px", background: "rgba(10, 14, 26, 0.95)", zIndex: 5, textAlign: "left" }}>
                <span className="text-luxury-gradient" style={{ fontWeight: "700", fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase" }}>
                  {event.category} Selection
                </span>

                <h2 style={{ color: "#ffffff", fontSize: "28px", fontWeight: "800", lineHeight: "1.25", margin: 0 }}>
                  {event.title}
                </h2>

                <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>
                  {event.tagLine}
                </p>

                {/* Info row */}
                <div style={{ display: "flex", gap: "24px", margin: "10px 0" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#cbd5e1" }}>
                    <Icons.Calendar size={15} className="text-luxury-gradient" />
                    <span style={{ fontSize: "13.5px" }}>
                      {new Date(event.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#cbd5e1" }}>
                    <Icons.MapPin size={15} style={{ color: "var(--lux-cyan)" }} />
                    <span style={{ fontSize: "13.5px" }}>{event.location.split(",")[0]}</span>
                  </div>
                </div>

                {/* Price, Action & Attendees */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "24px", marginTop: "10px" }}>
                  <div>
                    <div style={{ fontSize: "10px", textTransform: "uppercase", color: "#64748b", fontWeight: "700", letterSpacing: "1px" }}>TICKETS STARTING AT</div>
                    <div style={{ fontSize: "26px", fontWeight: "800", color: "#ffffff" }}>
                      ₹{event.price?.toLocaleString('en-IN')} <span style={{ fontSize: "12px", color: "#94a3b8", fontWeight: "500" }}>/pass</span>
                    </div>
                  </div>

                  <Link to={`/Events/${event.id}`} style={{ textDecoration: "none" }}>
                    <button className="group bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 hover:from-amber-400 hover:via-orange-500 hover:to-rose-500 text-white font-extrabold py-3 px-6 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] transform hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm cursor-pointer active:scale-95">
                      <span>Book Ticket</span>
                      <Icons.ArrowRight size={15} style={{ strokeWidth: "3" }} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Prev / Next Buttons */}
      <button 
        onClick={handlePrev} 
        style={{ position: "absolute", left: "20px", top: "50%", transform: "translateY(-50%)", width: "42px", height: "42px", borderRadius: "50%", background: "rgba(10, 14, 26, 0.6)", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#ffffff", display: "flex", alignItems: "center", justify: "center", cursor: "pointer", transition: "all 0.25s ease", zIndex: 10, alignContent: "center", justifyContent: "center" }}
        className="btn-glass-luxury"
      >
        <Icons.ChevronLeft size={20} />
      </button>
      <button 
        onClick={handleNext} 
        style={{ position: "absolute", right: "20px", top: "50%", transform: "translateY(-50%)", width: "42px", height: "42px", borderRadius: "50%", background: "rgba(10, 14, 26, 0.6)", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#ffffff", display: "flex", alignItems: "center", justify: "center", cursor: "pointer", transition: "all 0.25s ease", zIndex: 10, alignContent: "center", justifyContent: "center" }}
        className="btn-glass-luxury"
      >
        <Icons.ChevronRight size={20} />
      </button>

      {/* Progress Dots Indicator */}
      <div style={{ position: "absolute", bottom: "24px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "8px", zIndex: 10 }}>
        {slides.map((slide, idx) => (
          <button
            key={`dot-${slide.id}`}
            onClick={() => handleDotClick(idx)}
            style={{ 
              width: currentIndex === idx ? "24px" : "8px", 
              height: "8px", 
              borderRadius: "4px", 
              background: currentIndex === idx ? "var(--lux-text-gold-gradient)" : "rgba(255, 255, 255, 0.25)", 
              border: "none", 
              cursor: "pointer", 
              transition: "all 0.3s ease" 
            }}
          />
        ))}
      </div>
    </div>
  );
};
