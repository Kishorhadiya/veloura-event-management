import React, { useState, useEffect, useContext, useRef } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { EventContext } from "../context/EventContext";
import useAuth from "../context/useAuth";
import EventCard from "../components/EventCard";
import { getInitials } from "../utils/profileHelpers";
import jsPDF from "jspdf";
import QRCode from "qrcode";
import {
  User,
  Calendar as CalendarIcon,
  Heart,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Search,
  Upload,
  Trash2,
  Download,
  CheckCircle2,
  Ticket
} from "lucide-react";
import { toast } from "react-toastify";

// ── Booking Ticket Card Component ──────────────────────────────────────────────
function BookingTicketCard({ booking }) {
  const [viewOpen, setViewOpen] = useState(false);

  const handleDownload = async () => {
    try {
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a5" });
      const W = doc.internal.pageSize.getWidth();

      // Background gradient simulation
      doc.setFillColor(91, 16, 130);
      doc.rect(0, 0, W, 60, "F");

      // Header
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(18);
      doc.setFont("helvetica", "bold");
      doc.text("VELOURA EVENT PASS", W / 2, 18, { align: "center" });
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(booking.eventTitle || "Event Ticket", W / 2, 28, { align: "center" });

      // Booking ID
      doc.setFontSize(9);
      doc.text(`Booking ID: ${booking.id}`, W / 2, 38, { align: "center" });
      doc.text(`Tier: ${booking.tierName}  |  Qty: ${booking.quantity}`, W / 2, 46, { align: "center" });

      // Details section
      doc.setFillColor(248, 245, 255);
      doc.rect(0, 60, W, 120, "F");
      doc.setTextColor(30, 20, 60);
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");

      const details = [
        ["Issued To", booking.userName],
        ["Email", booking.userEmail],
        ["Venue", `${booking.location} (${booking.city})`],
        ["Date", `${new Date(booking.date).toLocaleDateString("en-GB")} | ${booking.time}`],
        ["Pass Tier", booking.tierName],
        ["Quantity", `${booking.quantity} Ticket(s)`],
        ["Total Paid", booking.totalPrice === 0 ? "FREE" : `Rs. ${booking.totalPrice}`],
        ["Status", booking.status || "Confirmed"],
      ];

      let y = 72;
      details.forEach(([label, value]) => {
        doc.setFont("helvetica", "bold");
        doc.setTextColor(139, 36, 178);
        doc.text(`${label}:`, 12, y);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 20, 60);
        doc.text(String(value || "—"), 52, y);
        y += 10;
      });

      // QR Code
      if (booking.qrCode) {
        doc.addImage(booking.qrCode, "PNG", W / 2 - 22, y + 4, 44, 44);
        doc.setTextColor(91, 16, 130);
        doc.setFontSize(8);
        doc.text("Gate Scan QR Code", W / 2, y + 52, { align: "center" });
      }

      // Footer
      doc.setFillColor(91, 16, 130);
      doc.rect(0, 188, W, 10, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(7);
      doc.text("veloura.io  |  Powered by Veloura Event Management", W / 2, 194, { align: "center" });

      doc.save(`Veloura-Pass-${booking.id}.pdf`);
      toast.success("Ticket downloaded as PDF!");
    } catch (err) {
      console.error(err);
      toast.error("Download failed. Please try again.");
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          {/* Event Image */}
          <div className="sm:w-36 h-32 sm:h-auto shrink-0 relative overflow-hidden bg-purple-50">
            <img
              src={booking.image || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80"}
              alt={booking.eventTitle}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-2 left-2 bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
              {booking.status || "Confirmed"}
            </span>
          </div>

          {/* Ticket Info */}
          <div className="flex-1 p-4 flex flex-col justify-between gap-3">
            <div>
              <h4 className="text-sm font-black text-slate-900 leading-tight line-clamp-2">
                {booking.eventTitle}
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                📍 {booking.city} &nbsp;•&nbsp; 📅 {new Date(booking.date).toLocaleDateString("en-GB")} &nbsp;•&nbsp; 🕐 {booking.time}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-purple-50 text-purple-800 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                  {booking.tierName}
                </span>
                <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  {booking.quantity} Ticket{booking.quantity > 1 ? "s" : ""}
                </span>
                <span className="bg-pink-50 text-pink-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  {booking.totalPrice === 0 ? "FREE" : `Rs. ${booking.totalPrice}`}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1.5 font-mono">Pass Ref: #{booking.id}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setViewOpen(true)}
                className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold py-2 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                <CheckCircle2 size={13} /> View Ticket
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2 px-4 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                <Download size={13} /> Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* View Ticket Modal */}
      {viewOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setViewOpen(false)}>
          <div
            className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-purple-100 text-center max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-1">Your Event Pass</h3>
            <p className="text-xs text-slate-500 mb-5">{booking.eventTitle}</p>

            <div className="bg-gradient-to-b from-purple-50 to-pink-50/50 rounded-2xl p-4 border border-purple-100 text-left space-y-3 mb-5">
              <div className="flex items-center justify-between border-b border-purple-200/60 pb-2">
                <div>
                  <p className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Pass Reference</p>
                  <p className="text-sm font-extrabold text-slate-900">#{booking.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Pass Tier</p>
                  <p className="text-xs font-extrabold text-slate-900">{booking.tierName} ({booking.quantity})</p>
                </div>
              </div>
              <div className="text-xs text-slate-700 space-y-1">
                <p><span className="font-bold">Issued To:</span> {booking.userName}</p>
                <p><span className="font-bold">Email:</span> {booking.userEmail}</p>
                <p><span className="font-bold">Venue:</span> {booking.location} ({booking.city})</p>
                <p><span className="font-bold">Date:</span> {new Date(booking.date).toLocaleDateString("en-GB")} | {booking.time}</p>
                <p><span className="font-bold">Total:</span> {booking.totalPrice === 0 ? "FREE" : `Rs. ${booking.totalPrice}`}</p>
              </div>
              {booking.qrCode && (
                <div className="flex flex-col items-center py-2">
                  <img src={booking.qrCode} alt="QR Code" className="w-32 h-32 rounded-2xl shadow-md border-2 border-white" />
                  <span className="text-[10px] font-bold text-purple-700 mt-2">Gate Scan QR Code Ready</span>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleDownload}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download size={14} /> Download PDF
              </button>
              <button
                type="button"
                onClick={() => setViewOpen(false)}
                className="flex-1 btn-pink text-xs py-3 px-4 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function Dashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const { events } = useContext(EventContext);
  const fileInputRef = useRef(null);

  // Active Tab: 'profile' | 'history' | 'saved' | 'calendar'
  const currentTab = searchParams.get("tab") || "profile";

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab]);

  // Profile Information Form State
  const [profileName, setProfileName] = useState(user?.name || "Kishor Hadiya");
  const [city, setCity] = useState(user?.city || "Ahmedabad");
  const [email, setEmail] = useState(user?.email || "kishor@veloura.io");
  const [mobileNumber, setMobileNumber] = useState(user?.phone || "+91 98765 43210");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");

  // Change Password State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);

  // Event History (Bookings)
  const [bookings, setBookings] = useState([]);
  // Saved Events (Wishlist)
  const [savedEventIds, setSavedEventIds] = useState([]);

  // Calendar State (Defaulting to May 2025 or Current)
  const [calendarDate, setCalendarDate] = useState(() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), 1); }); // Current Month

  useEffect(() => {
    if (user) {
      setProfileName(user.name || "Veloura Member");
      setEmail(user.email || "");
      if (user.city) setCity(user.city);
      if (user.phone) setMobileNumber(user.phone);
      setAvatarUrl(user.avatarUrl || "");
    }

    // Load bookings
    try {
      const stored = JSON.parse(localStorage.getItem("event_bookings") || "[]");
      setBookings(stored);
    } catch {
      setBookings([]);
    }

    // Load favorites
    try {
      const favs = JSON.parse(localStorage.getItem("event_favorites") || "[]");
      setSavedEventIds(favs);
    } catch {
      setSavedEventIds([]);
    }
  }, [user]);

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      toast.error("Image file size should be less than 3MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64Image = uploadEvent.target?.result;
      setAvatarUrl(base64Image);
      if (updateProfile) {
        updateProfile({ avatarUrl: base64Image });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl("");
    if (updateProfile) {
      updateProfile({ avatarUrl: "" });
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profileName.trim()) {
      toast.warning("Profile Name cannot be empty.");
      return;
    }
    if (updateProfile) {
      updateProfile({
        name: profileName,
        city,
        phone: mobileNumber,
        avatarUrl,
      });
    }
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      toast.warning("Please enter current and new password.");
      return;
    }
    if (newPassword.length < 6) {
      toast.warning("New password must be at least 6 characters.");
      return;
    }
    toast.success("Password updated successfully!");
    setCurrentPassword("");
    setNewPassword("");
  };

  const handleRemoveFavorite = (id) => {
    try {
      const updated = savedEventIds.filter((favId) => favId !== id);
      setSavedEventIds(updated);
      localStorage.setItem("event_favorites", JSON.stringify(updated));
      window.dispatchEvent(new Event("favoritesUpdated"));
    } catch (err) {
      console.error(err);
    }
  };

  // Calendar Month Navigation
  const prevMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1));
  };
  const prevYear = () => {
    setCalendarDate(new Date(calendarDate.getFullYear() - 1, calendarDate.getMonth(), 1));
  };
  const nextYear = () => {
    setCalendarDate(new Date(calendarDate.getFullYear() + 1, calendarDate.getMonth(), 1));
  };

  // Saved Events list
  const savedEventsList = events.filter((e) => savedEventIds.includes(e.id));
  // Event History list
  const historyEventsList = events.slice(0, 6);

  // Calendar Grid Calculations
  const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
  ];
  const yearNumber = calendarDate.getFullYear();
  const monthIndex = calendarDate.getMonth();
  const monthNumberStr = String(monthIndex + 1).padStart(2, "0");
  const monthNameStr = monthNames[monthIndex];

  const firstDayOfWeek = new Date(yearNumber, monthIndex, 1).getDay(); // 0 = Sun
  const totalDaysInMonth = new Date(yearNumber, monthIndex + 1, 0).getDate();

  // Calendar cells
  const calendarCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarCells.push({ day: null });
  }
  for (let d = 1; d <= totalDaysInMonth; d++) {
    // Check if any event falls on this day
    const matchedEvent = events.find((e) => {
      const eDate = new Date(e.date);
      return (
        eDate.getDate() === d &&
        eDate.getMonth() === monthIndex
      );
    });

    // Sample events placed on specific days for rich calendar demonstration
    let previewImage = null;
    let eventTitle = null;
    if (matchedEvent) {
      previewImage = matchedEvent.image;
      eventTitle = matchedEvent.title;
    } else if (monthIndex === 0) { // Jan mockups
      if (d === 3) {
        previewImage = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80";
        eventTitle = "Padura Musical Night";
      } else if (d === 6) {
        previewImage = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80";
        eventTitle = "Phoenix Concert";
      } else if (d === 16) {
        previewImage = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80";
        eventTitle = "CSE 40 Coding";
      } else if (d === 21) {
        previewImage = "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80";
        eventTitle = "SLIOT Innovation";
      } else if (d === 26) {
        previewImage = "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=400&q=80";
        eventTitle = "Spandana Concert";
      } else if (d === 31) {
        previewImage = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=80";
        eventTitle = "Civil Padura Stage";
      }
    }

    calendarCells.push({
      day: d,
      event: matchedEvent,
      image: previewImage,
      title: eventTitle
    });
  }

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-28">
      
      {/* 1. Purple Header Banner */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-36 pb-20 px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white capitalize">
            {currentTab === "profile" && "My Profile"}
            {currentTab === "history" && "My Event History,"}
            {currentTab === "saved" && "My Saved Events"}
            {currentTab === "calendar" && "Your Event Calender,"}
          </h1>
        </div>
      </section>

      {/* 2. Main Dashboard Section with Unified Sidebar & Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Standard Pill Menu matching template */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-purple-100/60 space-y-3">
              
              {/* Profile Information Tab */}
              <button
                onClick={() => setTab("profile")}
                className={`w-full py-4 px-6 rounded-2xl text-sm font-extrabold text-center transition-all cursor-pointer ${
                  currentTab === "profile"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25"
                    : "bg-slate-100/80 hover:bg-slate-200/80 text-slate-800"
                }`}
              >
                Profile Information
              </button>

              {/* Event History Tab */}
              <button
                onClick={() => setTab("history")}
                className={`w-full py-4 px-6 rounded-2xl text-sm font-extrabold text-center transition-all cursor-pointer ${
                  currentTab === "history"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25"
                    : "bg-slate-100/80 hover:bg-slate-200/80 text-slate-800"
                }`}
              >
                Event History
              </button>

              {/* Saved Events Tab */}
              <button
                onClick={() => setTab("saved")}
                className={`w-full py-4 px-6 rounded-2xl text-sm font-extrabold text-center transition-all cursor-pointer ${
                  currentTab === "saved"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25"
                    : "bg-slate-100/80 hover:bg-slate-200/80 text-slate-800"
                }`}
              >
                Saved Events
              </button>

              {/* Event Calendar Tab */}
              <button
                onClick={() => setTab("calendar")}
                className={`w-full py-4 px-6 rounded-2xl text-sm font-extrabold text-center transition-all cursor-pointer ${
                  currentTab === "calendar"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25"
                    : "bg-slate-100/80 hover:bg-slate-200/80 text-slate-800"
                }`}
              >
                Event Calendar
              </button>

            </div>
          </div>

          {/* Right Content Area: Switched by Tab */}
          <div className="lg:col-span-9">
            
            {/* ----------------- TAB 1: PROFILE INFORMATION (My Profile.jpg) ----------------- */}
            {currentTab === "profile" && (
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#8b24b2] via-[#751b9e] to-[#5b1082] p-8 sm:p-12 text-white shadow-2xl">
                
                {/* Avatar with Dynamic Initials / Uploaded Image */}
                <div className="flex flex-col items-center justify-center mb-8">
                  <div className="relative group">
                    <div
                      className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl flex items-center justify-center text-3xl sm:text-4xl font-black text-white select-none transition-all"
                      style={{
                        background: avatarUrl
                          ? "transparent"
                          : (user?.avatarColor || "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)"),
                      }}
                    >
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt={profileName || "Profile avatar"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{getInitials(profileName || user?.name || "User")}</span>
                      )}
                    </div>

                    {/* Hidden file input for uploading picture */}
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleAvatarUpload}
                      accept="image/*"
                      className="hidden"
                    />

                    {/* Edit / Upload Photo Button */}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-1 right-1 bg-white text-purple-900 rounded-full p-2.5 shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer border border-purple-100"
                      title="Upload profile photo"
                    >
                      <Edit3 size={16} />
                    </button>
                  </div>

                  {avatarUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveAvatar}
                      className="mt-2 text-[11px] font-semibold text-purple-200 hover:text-white underline cursor-pointer"
                    >
                      Remove Photo
                    </button>
                  )}

                  <div className="text-center mt-3">
                    <h2 className="text-3xl font-black text-blue-400">
                      Hello,
                    </h2>
                    <p className="text-sm font-semibold text-purple-200">
                      {profileName || "User Name"}
                    </p>
                  </div>
                </div>

                {/* Profile Form with Underline Inputs */}
                <form onSubmit={handleSaveProfile} className="space-y-6 max-w-2xl mx-auto">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    
                    {/* Profile Name */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-purple-200 block">Profile Name:</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full bg-transparent border-b border-purple-300/50 focus:border-white text-white font-medium text-sm py-1.5 outline-none transition-colors"
                      />
                    </div>

                    {/* City / Location */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-purple-200 block">City / Location:</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-transparent border-b border-purple-300/50 focus:border-white text-white font-medium text-sm py-1.5 outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-purple-200 block">Email:</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent border-b border-purple-300/50 focus:border-white text-white font-medium text-sm py-1.5 outline-none transition-colors"
                      />
                    </div>

                    {/* Mobile Number */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-purple-200 block">Mobile Number:</label>
                      <input
                        type="text"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full bg-transparent border-b border-purple-300/50 focus:border-white text-white font-medium text-sm py-1.5 outline-none transition-colors"
                      />
                    </div>

                  </div>

                  {/* Change Password Card Container */}
                  <div className="pt-6">
                    <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-white/10 space-y-4">
                      <h3 className="text-sm font-bold text-white tracking-wide">Change Password</h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Current Password */}
                        <div className="space-y-1">
                          <label className="text-[11px] font-semibold text-purple-200">Current Password:</label>
                          <div className="relative">
                            <input
                              type={showCurrentPass ? "text" : "password"}
                              value={currentPassword}
                              onChange={(e) => setCurrentPassword(e.target.value)}
                              placeholder="Enter current password"
                              className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 pr-9 text-xs text-white outline-none focus:border-white"
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPass(!showCurrentPass)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                            >
                              {showCurrentPass ? <EyeOff size={14} /> : <Eye size={14} />}
                            </button>
                          </div>
                        </div>

                        {/* New Password */}
                        <div className="space-y-1">
                          <label className="text-[11px] font-semibold text-purple-200">New Password:</label>
                          <div className="relative">
                            <input
                              type={showNewPass ? "text" : "password"}
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                              placeholder="Enter new password"
                              className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 pr-9 text-xs text-white outline-none focus:border-white"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPass(!showNewPass)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                            >
                              {showNewPass ? <EyeOff size={14} /> : <Eye size={14} />}
                            </button>
                          </div>
                          <p className="text-[10px] text-purple-200/80 leading-tight pt-1">
                            Must contain at least one number and one special character (e.g. @, #, $, etc.)
                          </p>
                        </div>

                      </div>

                      <div className="text-right pt-2">
                        <button
                          type="button"
                          onClick={handleSavePassword}
                          className="bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold py-2 px-6 rounded-full shadow transition-all cursor-pointer"
                        >
                          Save Password
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* Save Changes Button */}
                  <div className="text-center pt-4">
                    <button
                      type="submit"
                      className="btn-pink w-full sm:w-auto px-12 py-3.5 text-sm font-black cursor-pointer shadow-xl"
                    >
                      Save Changes
                    </button>
                  </div>

                </form>

              </div>
            )}

            {/* ----------------- TAB 2: EVENT HISTORY (event history.jpg) ----------------- */}
            {currentTab === "history" && (
              <div className="space-y-6">
                {bookings.length === 0 ? (
                  <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 shadow-sm max-w-md mx-auto">
                    <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-4">
                      <Ticket size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No Booked Tickets Yet</h3>
                    <p className="text-xs text-slate-500 mb-6">
                      Book your first event to see your tickets and passes here!
                    </p>
                    <Link to="/Events" className="btn-pink text-xs py-2.5 px-6">
                      Explore Events
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <BookingTicketCard key={booking.id} booking={booking} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ----------------- TAB 3: SAVED EVENTS (saved events.jpg) ----------------- */}
            {currentTab === "saved" && (
              <div className="space-y-8">
                {savedEventsList.length === 0 ? (
                  <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 shadow-sm max-w-md mx-auto">
                    <div className="w-16 h-16 rounded-full bg-pink-50 text-pink-500 flex items-center justify-center mx-auto mb-4">
                      <Heart size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No Saved Events Yet</h3>
                    <p className="text-xs text-slate-500 mb-6">
                      Click the bookmark icon on any event card to save events to your personal wishlist!
                    </p>
                    <Link to="/Events" className="btn-pink text-xs py-2.5 px-6">
                      Explore Events
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {savedEventsList.map((event) => (
                        <EventCard
                          key={event.id}
                          event={event}
                          showRemoveBtn={true}
                          onRemoveFavorite={handleRemoveFavorite}
                        />
                      ))}
                    </div>

                    <div className="text-center pt-6">
                      <button
                        onClick={() => toast.info("Showing all saved wishlist events.")}
                        className="btn-purple-outline"
                      >
                        Load More
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* ----------------- TAB 4: EVENT CALENDAR (event calender.jpg) ----------------- */}
            {currentTab === "calendar" && (
              <div className="space-y-6">
                
                {/* Calendar Card Container */}
                <div className="bg-gradient-to-br from-[#8b24b2] via-[#751b9e] to-[#5b1082] rounded-3xl p-6 sm:p-8 text-white shadow-2xl">
                  
                  {/* Top Header Controls with Icon & Navigation Buttons */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-black text-white">Your Event Calender,</h2>
                      <CalendarIcon size={24} className="text-white" />
                    </div>

                    {/* Navigation Pills (Previous Month, Previous Year, Next Month, Next Year) */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={prevMonth}
                        className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-2 px-4 rounded-full transition-all cursor-pointer"
                      >
                        Previous Month
                      </button>
                      <button
                        onClick={nextMonth}
                        className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-2 px-4 rounded-full transition-all cursor-pointer"
                      >
                        Next Month
                      </button>
                      <button
                        onClick={prevYear}
                        className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-2 px-4 rounded-full transition-all cursor-pointer"
                      >
                        Previous Year
                      </button>
                      <button
                        onClick={nextYear}
                        className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-2 px-4 rounded-full transition-all cursor-pointer"
                      >
                        Next Year
                      </button>
                    </div>

                  </div>

                  {/* Calendar White Grid Container */}
                  <div className="bg-white rounded-2xl p-4 sm:p-6 text-slate-800 shadow-inner">
                    
                    {/* Month Banner Title: e.g. "01 JANUARY 2025" */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                      <span className="text-3xl font-black text-slate-900 tracking-tight">
                        {monthNumberStr}
                      </span>
                      <span className="text-2xl sm:text-3xl font-black text-slate-800 tracking-wider uppercase">
                        {monthNameStr}
                      </span>
                      <span className="text-3xl font-black text-slate-900 tracking-tight">
                        {yearNumber}
                      </span>
                    </div>

                    {/* Weekday Headers */}
                    <div className="grid grid-cols-7 text-center font-black text-[11px] sm:text-xs text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-100 pb-2">
                      <span>SUN</span>
                      <span>MON</span>
                      <span>TUE</span>
                      <span>WED</span>
                      <span>THU</span>
                      <span>FRI</span>
                      <span>SAT</span>
                    </div>

                    {/* Day Cells with Event Image Previews */}
                    <div className="grid grid-cols-7 border-t border-l border-slate-200">
                      {calendarCells.map((cell, idx) => (
                        <div
                          key={idx}
                          className="min-h-[64px] sm:min-h-[85px] border-r border-b border-slate-200 p-1 sm:p-1.5 relative flex flex-col justify-between bg-white hover:bg-purple-50/40 transition-colors"
                        >
                          {cell.day ? (
                            <>
                              <span className="text-[11px] sm:text-xs font-bold text-slate-700">
                                {cell.day}
                              </span>

                              {/* Event Image Badge */}
                              {cell.image && (
                                <Link
                                  to={cell.event ? `/Events/${cell.event.id}` : "/Events"}
                                  className="mt-1 block rounded-lg overflow-hidden border border-purple-200 shadow-xs hover:scale-105 transition-transform"
                                  title={cell.title || "Live Event"}
                                >
                                  <img
                                    src={cell.image}
                                    alt="event badge"
                                    className="w-full h-8 sm:h-12 object-cover"
                                  />
                                </Link>
                              )}
                            </>
                          ) : null}
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Add Event Hot Pink Button */}
                  <div className="text-center pt-6">
                    <Link
                      to="/create-event"
                      className="btn-pink px-12 py-3.5 text-sm font-black shadow-xl"
                    >
                      Add Event
                    </Link>
                  </div>

                </div>

              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}