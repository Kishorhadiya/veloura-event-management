import React, { useContext, useEffect } from "react";
import { EventContext } from "../context/EventContext";
import HeroSection from "../components/home/HeroSection";
import CategoriesSection from "../components/home/CategoriesSection";
import UpcomingEventsSection from "../components/home/UpcomingEventsSection";
import AddEventBannerSection from "../components/home/AddEventBannerSection";
import PastEventsSection from "../components/home/PastEventsSection";
import ReviewsSection from "../components/home/ReviewsSection";

export default function Home() {
  const { events } = useContext(EventContext);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#fcfbfe] text-slate-800">
      {/* 1. Hero Section with Carousel & Search Filters */}
      <HeroSection featuredEvents={events.slice(0, 3)} />

      {/* 2. Category Badges (Music, Conferences, Celebrations, Games) */}
      <CategoriesSection />

      {/* 3. Upcoming Events Section */}
      <UpcomingEventsSection events={events} />

      {/* 4. Add Your Loving Event Banner */}
      <AddEventBannerSection />

      {/* 5. Past Successful Events (Articles / Blog) */}
      <PastEventsSection />

      {/* 6. Reviews About Us (+ Add Yours) */}
      <ReviewsSection />
    </main>
  );
}