import React from "react";

export const EventCardSkeleton = () => {
  return (
    <div className="event-premium-card opacity-60" style={{ border: "1px solid rgba(255,255,255,0.03)" }}>
      {/* Shimmer Image */}
      <div className="card-img-wrap skeleton-shimmer" style={{ minHeight: "200px" }}></div>
      
      {/* Shimmer Details */}
      <div className="card-details-wrap">
        <div style={{ display: "flex", gap: "12px", marginBottom: "8px" }}>
          <div className="skeleton-shimmer" style={{ width: "80px", height: "14px", borderRadius: "4px" }}></div>
          <div className="skeleton-shimmer" style={{ width: "60px", height: "14px", borderRadius: "4px" }}></div>
        </div>
        
        {/* Title */}
        <div className="skeleton-shimmer" style={{ width: "90%", height: "24px", borderRadius: "6px", marginBottom: "12px" }}></div>
        
        {/* Description lines */}
        <div className="skeleton-shimmer" style={{ width: "100%", height: "14px", borderRadius: "4px", marginBottom: "6px" }}></div>
        <div className="skeleton-shimmer" style={{ width: "95%", height: "14px", borderRadius: "4px", marginBottom: "6px" }}></div>
        <div className="skeleton-shimmer" style={{ width: "60%", height: "14px", borderRadius: "4px" }}></div>
        
        {/* Footer pricing shimmer */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.03)", paddingTop: "16px", marginTop: "16px" }}>
          <div>
            <div className="skeleton-shimmer" style={{ width: "40px", height: "10px", borderRadius: "2px", marginBottom: "4px" }}></div>
            <div className="skeleton-shimmer" style={{ width: "70px", height: "20px", borderRadius: "4px" }}></div>
          </div>
          <div className="skeleton-shimmer" style={{ width: "90px", height: "36px", borderRadius: "8px" }}></div>
        </div>
      </div>
    </div>
  );
};

export const EventSkeletonGrid = ({ count = 6 }) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "32px", width: "100%" }}>
      {Array.from({ length: count }).map((_, idx) => (
        <EventCardSkeleton key={idx} />
      ))}
    </div>
  );
};

export const EventDetailSkeleton = () => {
  return (
    <div className="events-page-wrapper animate-fade-in" style={{ paddingBottom: "100px" }}>
      {/* Banner Shimmer */}
      <div className="skeleton-shimmer" style={{ height: "45vh", width: "100%" }}></div>
      
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px", display: "grid", gridTemplateColumns: "2fr 1fr", gap: "48px" }}>
        {/* Left Side Content */}
        <div>
          {/* Tagline */}
          <div className="skeleton-shimmer" style={{ width: "80%", height: "20px", borderRadius: "4px", marginBottom: "16px" }}></div>
          {/* Description */}
          <div className="skeleton-shimmer" style={{ width: "100%", height: "16px", borderRadius: "4px", marginBottom: "8px" }}></div>
          <div className="skeleton-shimmer" style={{ width: "98%", height: "16px", borderRadius: "4px", marginBottom: "8px" }}></div>
          <div className="skeleton-shimmer" style={{ width: "95%", height: "16px", borderRadius: "4px", marginBottom: "8px" }}></div>
          <div className="skeleton-shimmer" style={{ width: "40%", height: "16px", borderRadius: "4px", marginBottom: "48px" }}></div>
          
          {/* Tabs Shimmer */}
          <div style={{ display: "flex", gap: "24px", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "12px", marginBottom: "24px" }}>
            <div className="skeleton-shimmer" style={{ width: "80px", height: "18px", borderRadius: "4px" }}></div>
            <div className="skeleton-shimmer" style={{ width: "100px", height: "18px", borderRadius: "4px" }}></div>
            <div className="skeleton-shimmer" style={{ width: "70px", height: "18px", borderRadius: "4px" }}></div>
          </div>
          
          <div className="skeleton-shimmer" style={{ width: "100%", height: "200px", borderRadius: "12px" }}></div>
        </div>
        
        {/* Right Side Cards */}
        <div>
          <div className="skeleton-shimmer" style={{ width: "100%", height: "180px", borderRadius: "16px", marginBottom: "24px" }}></div>
          <div className="skeleton-shimmer" style={{ width: "100%", height: "240px", borderRadius: "16px" }}></div>
        </div>
      </div>
    </div>
  );
};
