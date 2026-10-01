import React from "react";
import { Link } from "react-router-dom";
import { Music, Users, PartyPopper, Gamepad2 } from "lucide-react";

export default function CategoriesSection() {
  const categories = [
    {
      name: "Music Events",
      categoryKey: "Music",
      icon: <Music size={26} className="text-purple-700" />,
    },
    {
      name: "Conferences",
      categoryKey: "Conferences",
      icon: <Users size={26} className="text-purple-700" />,
    },
    {
      name: "Annual Celebrations",
      categoryKey: "Annual Celebrations",
      icon: <PartyPopper size={26} className="text-purple-700" />,
    },
    {
      name: "Games",
      categoryKey: "Games",
      icon: <Gamepad2 size={26} className="text-purple-700" />,
    },
  ];

  return (
    <section className="py-12 px-6 relative z-10 bg-gradient-to-b from-[#400d5a] via-[#35074d] to-[#2d0542]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/Events?category=${encodeURIComponent(cat.categoryKey)}`}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              {/* Circular White Badge */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300 border-4 border-white/20">
                {cat.icon}
              </div>
              
              {/* Category Name */}
              <span className="mt-3.5 text-xs sm:text-sm font-bold text-white tracking-wide group-hover:text-purple-200 transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
