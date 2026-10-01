import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";
import { toast } from "react-toastify";
import { Calendar, MapPin, Tag, Image as ImageIcon, Building2, FileText, DollarSign } from "lucide-react";
import { citiesList } from "../data/eventsData";

export default function CreateEvent() {
  const { addEvent } = useContext(EventContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    category: "Music",
    city: "Ahmedabad",
    location: "Riverfront Event Centre, Ahmedabad",
    date: "",
    time: "",
    price: "0",
    isFree: true,
    organizer: "",
    contact: "",
    description: "",
    image: "",
    tags: ""
  });

  const [imagePreview, setImagePreview] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    if (name === "image") {
      setImagePreview(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.date) {
      toast.warning("Please fill in event title and event date.");
      return;
    }

    const d = new Date(formData.date);
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    const newEvent = {
      id: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now(),
      title: formData.title.trim(),
      subtitle: formData.subtitle.trim() || `By ${formData.organizer || "Event Host"}`,
      category: formData.category,
      city: formData.city || "Colombo",
      location: formData.location || `${formData.city} Convention Center`,
      date: formData.date + (formData.time ? `T${formData.time}` : "T18:00:00"),
      displayDate: {
        month: monthNames[d.getMonth()] || "MAY",
        day: String(d.getDate() || 15)
      },
      time: formData.time ? `${formData.time}` : "6:00 PM - 10:00 PM",
      price: Number(formData.price || 0),
      isFree: Number(formData.price || 0) === 0,
      rating: 5.0,
      reviewsCount: 1,
      tags: formData.tags ? formData.tags.split(",").map((t) => `>> ${t.trim()}`) : [">> Live Event", ">> Open for all"],
      summary: formData.description.slice(0, 100) + "...",
      description: formData.description,
      image: formData.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
      gallery: [],
      status: "OPEN",
      attendees: { count: 1, avatars: [] },
      organizer: formData.organizer || "Veloura Community",
      contact: formData.contact || "+94 11 265 0301",
      capacity: 500,
      type: "Offline",
      isUpcoming: true,
      isPopular: true
    };

    addEvent(newEvent);
    toast.success("Event created and published successfully!");
    navigate("/Events");
  };

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-24">
      
      {/* Header Banner */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-36 pb-20 px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10 space-y-2">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            Add Your Loving Event
          </h1>
          <p className="text-sm sm:text-base text-purple-200/90 font-medium">
            Publish an upcoming live concert, tech summit, masterclass, or celebration on FestiveFlow
          </p>
        </div>
      </section>

      {/* Form Container */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-100">
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Title */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">Event Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Colombo Sunset Acoustic Festival"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                  required
                />
              </div>

              {/* Subtitle / Department */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Event Tagline / Subtitle</label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleChange}
                  placeholder="e.g. Soulful Folk & Classical Live Session"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                />
              </div>

              {/* Category */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors cursor-pointer"
                >
                  <option value="Music">Music Events</option>
                  <option value="Conferences">Conferences & Tech</option>
                  <option value="Celebrations">Celebrations & Festivals</option>
                  <option value="Games">Games & Esports</option>
                </select>
              </div>

              {/* City */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">City / Region *</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors cursor-pointer"
                >
                  {citiesList.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Venue Location */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Venue & Address</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Nelum Pokuna Theatre, Colombo"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                />
              </div>

              {/* Date */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Event Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                  required
                />
              </div>

              {/* Time */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Time</label>
                <input
                  type="text"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  placeholder="e.g. 6:30 PM - 11:30 PM"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                />
              </div>

              {/* Price */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Ticket Price (Rs. - Set 0 for FREE)</label>
                <input
                  type="number"
                  min="0"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                />
              </div>

              {/* Organizer */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Organized By</label>
                <input
                  type="text"
                  name="organizer"
                  value={formData.organizer}
                  onChange={handleChange}
                  placeholder="e.g. Leo Club of UOM"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                />
              </div>

              {/* Image URL */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">Banner Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                />
              </div>

              {/* Tags */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">Bullet Highlights (comma separated)</label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="Musical Event, All universities students can join"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors"
                />
              </div>

              {/* Description */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">Event Description</label>
                <textarea
                  rows="4"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write full event details and expectations..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-colors resize-y"
                  required
                />
              </div>

            </div>

            {/* Submit Button */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                className="btn-pink px-12 py-4 text-sm font-black shadow-xl cursor-pointer"
              >
                Publish Event
              </button>
            </div>

          </form>

        </div>
      </section>

    </div>
  );
}
