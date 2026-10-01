import React, { useState } from "react";
import { pastSuccessfulArticles } from "../../data/eventsData";

export default function PastEventsSection() {
  const [articles, setArticles] = useState(pastSuccessfulArticles);
  const [loading, setLoading] = useState(false);

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      // Add a couple more article items
      const additional = [
        {
          id: `extra-${Date.now()}-1`,
          title: "Designing Interactive Visualizations for Campus Robotics Fests",
          excerpt: "Sekarang, kamu bisa produksi tiket fisik untuk eventmu bersama Bostiketbos. Hanya perlu mengikuti beberapa langkah mudah.",
          date: "15 Mar",
          author: "Jhon Doe",
          category: "Design",
          image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: `extra-${Date.now()}-2`,
          title: "Building Community-Led Hackathons Across Sri Lankan Universities",
          excerpt: "Sekarang, kamu bisa produksi tiket fisik untuk eventmu bersama Bostiketbos. Hanya perlu mengikuti beberapa langkah mudah.",
          date: "18 Mar",
          author: "Jhon Doe",
          category: "Community",
          image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: `extra-${Date.now()}-3`,
          title: "Padura Acoustic Traditions: Bridging Music & Campus Life",
          excerpt: "Sekarang, kamu bisa produksi tiket fisik untuk eventmu bersama Bostiketbos. Hanya perlu mengikuti beberapa langkah mudah.",
          date: "20 Mar",
          author: "Jhon Doe",
          category: "Culture",
          image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
        }
      ];
      setArticles((prev) => [...prev, ...additional]);
      setLoading(false);
    }, 500);
  };

  return (
    <section className="py-16 px-4 sm:px-6 relative bg-[#fcfbfe]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Past Succesfull Events
          </h2>
          <p className="text-sm text-slate-500 font-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* 3-Column Article Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {articles.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_35px_rgba(126,34,206,0.12)] border border-slate-100 transition-all duration-300 flex flex-col group"
            >
              <div className="h-48 sm:h-52 overflow-hidden bg-slate-100 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-normal mt-3 line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                  {item.date} - {item.author}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center">
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="btn-purple-outline disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>

      </div>
    </section>
  );
}
