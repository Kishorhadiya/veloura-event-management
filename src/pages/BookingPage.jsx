import React, { useContext, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";
import useAuth from "../context/useAuth";
import EventCard from "../components/EventCard";
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Minus, 
  Plus, 
  CheckCircle2, 
  Download, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Tag, 
  Check, 
  Share2,
  Filter
} from "lucide-react";
import { toast } from "react-toastify";
import QRCode from "qrcode";
import jsPDF from "jspdf";
import { citiesList } from "../data/eventsData";

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events } = useContext(EventContext);
  const { user } = useAuth();

  // Find target event by id, or default to first event
  const currentEvent = events.find((e) => e.id === id) || events[0];
  const [selectedEventId, setSelectedEventId] = useState(currentEvent?.id || "");

  // City-wise event selector states
  const [selectedFilterCity, setSelectedFilterCity] = useState(currentEvent?.city || "all");

  // Get event being registered
  const event = events.find((e) => e.id === selectedEventId) || currentEvent;

  // Tier pricing
  const defaultTiers = [
    { name: "Standard Pass", price: event?.price || 0, label: event?.price === 0 ? "FREE Entry" : `Rs. ${event?.price}` },
    { name: "VIP Experience Pass", price: (event?.price || 0) > 0 ? Math.round((event?.price || 0) * 1.8) : 299, label: (event?.price || 0) > 0 ? `Rs. ${Math.round((event?.price || 0) * 1.8)} (Front Row & Lounge)` : "Rs. 299 (VIP Entry)" },
    { name: "Student Pass", price: (event?.price || 0) > 0 ? Math.round((event?.price || 0) * 0.7) : 0, label: (event?.price || 0) > 0 ? `Rs. ${Math.round((event?.price || 0) * 0.7)} (Valid ID Required)` : "FREE (Student ID)" }
  ];

  const availableTiers = event?.tiers && event.tiers.length > 0 ? event.tiers : defaultTiers;
  
  const [selectedTier, setSelectedTier] = useState(availableTiers[0]?.name || "Standard Pass");
  const [tierPrice, setTierPrice] = useState(availableTiers[0]?.price || event?.price || 0);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(event?.image);

  // Attendee registration form data
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    city: user?.city || event?.city || "Ahmedabad",
    organization: "",
    specialRequirements: "",
    agreedToTerms: true
  });

  // Promo Code State
  const [promoInput, setPromoInput] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percent e.g. 10 for 10%
  const [promoMessage, setPromoMessage] = useState("");

  // Processing & Confirmation
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [qrDataUrl, setQrDataUrl] = useState("");

  // Synchronize when route id or event changes
  useEffect(() => {
    window.scrollTo(0, 0);
    if (id && id !== selectedEventId) {
      setSelectedEventId(id);
    }
  }, [id]);

  useEffect(() => {
    if (event) {
      setSelectedImage(event.image);
      const tiers = event.tiers && event.tiers.length > 0 ? event.tiers : defaultTiers;
      setSelectedTier(tiers[0].name);
      setTierPrice(tiers[0].price);
      if (event.city && selectedFilterCity === "all") {
        setSelectedFilterCity(event.city);
      }
      setFormData((prev) => ({
        ...prev,
        city: prev.city || event.city || "Ahmedabad"
      }));
    }
  }, [selectedEventId, event?.id]);

  // Autofill if user logs in later
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || "",
        email: prev.email || user.email || ""
      }));
    }
  }, [user]);

  // Calculate pricing
  const subTotal = (tierPrice || 0) * quantity;
  const discountAmount = Math.round((subTotal * appliedDiscount) / 100);
  const finalPrice = Math.max(0, subTotal - discountAmount);

  // Handle Form Input Change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // Handle Tier selection
  const handleTierSelect = (tier) => {
    setSelectedTier(tier.name);
    setTierPrice(tier.price);
  };

  // Switch event on dropdown/city selector
  const handleEventSwitch = (eventId) => {
    setSelectedEventId(eventId);
    navigate(`/Events/${eventId}/book`);
  };

  // Handle Promo Code
  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (code === "FESTIVE10" || code === "FLOW10" || code === "VELOURA10") {
      setAppliedDiscount(10);
      setPromoMessage("🎉 10% Festive Special Discount Applied!");
      toast.success("Promo code applied! 10% discount.");
    } else if (code === "STUDENT50" || code === "CAMPUS50") {
      setAppliedDiscount(50);
      setPromoMessage("🎓 50% Campus Pass Discount Applied!");
      toast.success("50% Student discount applied!");
    } else if (code === "VIP20") {
      setAppliedDiscount(20);
      setPromoMessage("✨ 20% VIP Access Discount Applied!");
      toast.success("20% VIP discount applied!");
    } else {
      setAppliedDiscount(0);
      setPromoMessage("");
      toast.error("Invalid Promo Code. Try 'FESTIVE10' or 'STUDENT50'");
    }
  };

  // Handle Registration & Booking Submission
  const handleProceedRegistration = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      toast.warning("Please enter attendee full name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      toast.warning("Please enter a valid email address for receiving passes.");
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      toast.warning("Please provide a valid contact/WhatsApp number.");
      return;
    }
    if (!formData.agreedToTerms) {
      toast.warning("Please agree to the event registration terms.");
      return;
    }

    setIsProcessing(true);

    try {
      const bookingId = `FF-${Math.floor(100000 + Math.random() * 900000)}`;
      const qrPayload = JSON.stringify({
        bookingId,
        eventId: event.id,
        eventTitle: event.title,
        city: event.city || formData.city,
        location: event.location,
        attendeeName: formData.fullName,
        attendeeEmail: formData.email,
        attendeePhone: formData.phone,
        organization: formData.organization || "Independent",
        tier: selectedTier,
        quantity,
        totalPaid: finalPrice,
        timestamp: new Date().toISOString()
      });

      const qrCodeImage = await QRCode.toDataURL(qrPayload, {
        width: 320,
        margin: 2,
        color: { dark: "#3b0764", light: "#ffffff" }
      });

      setQrDataUrl(qrCodeImage);

      const bookingRecord = {
        id: bookingId,
        eventId: event.id,
        eventTitle: event.title,
        city: event.city || formData.city,
        location: event.location,
        date: event.date,
        time: event.time || "Full Day",
        image: event.image,
        userEmail: formData.email,
        userName: formData.fullName,
        phone: formData.phone,
        organization: formData.organization,
        specialNotes: formData.specialRequirements,
        tierName: selectedTier,
        quantity,
        unitPrice: tierPrice,
        discountApplied: discountAmount,
        totalPrice: finalPrice,
        status: "Confirmed",
        createdAt: new Date().toISOString(),
        qrCode: qrCodeImage
      };

      // Save to localStorage
      const existing = JSON.parse(localStorage.getItem("event_bookings") || "[]");
      localStorage.setItem("event_bookings", JSON.stringify([bookingRecord, ...existing]));

      // Dispatch event for any reactive listener components
      window.dispatchEvent(new Event("bookingsUpdated"));

      setTimeout(() => {
        setIsProcessing(false);
        setBookingSuccess(bookingRecord);
        toast.success(`Registration Confirmed for ${formData.fullName}!`);
      }, 1000);
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      toast.error("An error occurred while confirming registration.");
    }
  };

  // Generate & Download PDF
  const handleDownloadPDF = () => {
    if (!bookingSuccess) return;
    try {
      const doc = new jsPDF();
      
      // Header Banner
      doc.setFillColor(107, 17, 135);
      doc.rect(0, 0, 210, 35, "F");
      
      doc.setFontSize(22);
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.text("FESTIVEFLOW EVENT DIGITAL PASS", 15, 22);

      // Pass ID & Date
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`PASS ID: #${bookingSuccess.id}`, 145, 18);
      doc.text(`ISSUED: ${new Date(bookingSuccess.createdAt).toLocaleDateString("en-GB")}`, 145, 25);

      // Event Details
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(16);
      doc.setFont("helvetica", "bold");
      doc.text(bookingSuccess.eventTitle, 15, 50);

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(71, 85, 105);
      doc.text(`📍 Venue: ${bookingSuccess.location} (${bookingSuccess.city})`, 15, 60);
      doc.text(`📅 Date & Time: ${new Date(bookingSuccess.date).toLocaleDateString("en-GB")} | ${bookingSuccess.time}`, 15, 68);
      doc.text(`🎟️ Pass Tier: ${bookingSuccess.tierName}  |  Quantity: ${bookingSuccess.quantity} Pass(es)`, 15, 76);
      doc.text(`💰 Total Amount: ${bookingSuccess.totalPrice === 0 ? "FREE ENTRY" : `Rs. ${bookingSuccess.totalPrice}`}`, 15, 84);

      // Attendee Section
      doc.setDrawColor(226, 232, 240);
      doc.line(15, 92, 195, 92);

      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(107, 17, 135);
      doc.text("REGISTERED ATTENDEE DETAILS", 15, 102);

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(30, 41, 59);
      doc.text(`Full Name: ${bookingSuccess.userName}`, 15, 112);
      doc.text(`Email: ${bookingSuccess.userEmail}`, 15, 120);
      doc.text(`Phone: ${bookingSuccess.phone || "N/A"}`, 15, 128);
      if (bookingSuccess.organization) {
        doc.text(`Organization / College: ${bookingSuccess.organization}`, 15, 136);
      }

      // QR Code Placement
      if (qrDataUrl) {
        doc.addImage(qrDataUrl, "PNG", 125, 98, 70, 70);
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text("Scan QR at entrance gate for validation", 125, 172);
      }

      // Important Instructions Footer
      doc.setFillColor(248, 250, 252);
      doc.rect(15, 185, 180, 50, "F");
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(30, 41, 59);
      doc.text("ENTRY GUIDELINES & INFORMATION", 20, 196);
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 116, 139);
      doc.text("1. Present this digital PDF pass on your phone or print at the entrance.", 20, 204);
      doc.text("2. Please carry a valid Government ID / Student ID for security verification.", 20, 212);
      doc.text("3. Gates open 45 minutes prior to scheduled start time.", 20, 220);
      doc.text("4. Support: support@festiveflow.com | +91 79 2658 0001", 20, 228);

      doc.save(`FestiveFlow-Pass-${bookingSuccess.id}.pdf`);
      toast.success("PDF Event Pass Downloaded!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate PDF ticket pass.");
    }
  };

  // Gallery items for preview
  const galleryItems = [
    event?.image,
    ...(event?.gallery || [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80"
    ])
  ].filter(Boolean).slice(0, 4);

  // Events filtered by the selected city in selector
  const cityFilteredEvents = events.filter((e) => {
    if (selectedFilterCity === "all") return true;
    return (
      e.city?.toLowerCase() === selectedFilterCity.toLowerCase() ||
      e.location?.toLowerCase().includes(selectedFilterCity.toLowerCase())
    );
  });

  // Recommended other events
  const otherSameCityEvents = events.filter((e) => e.id !== event?.id && (e.city === event?.city || selectedFilterCity === "all")).slice(0, 2);

  if (!event) {
    return (
      <div className="min-h-screen bg-[#fcfbfe] flex items-center justify-center pt-24 pb-12 px-6 text-center">
        <div className="bg-white rounded-3xl p-10 shadow-lg max-w-md">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Event Not Found</h2>
          <p className="text-xs text-slate-500 mb-6">Please select an event from our Gujarat events catalog.</p>
          <Link to="/Events" className="btn-pink text-xs">
            Browse All Events
          </Link>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(event.date).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-24">
      
      {/* 1. Header Banner */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-32 pb-16 px-4 sm:px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-pink-300 border border-white/15">
            <Sparkles size={14} className="text-pink-400" />
            <span>Official Event Registration & Passes</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Register for Event
          </h1>

          <p className="text-xs sm:text-sm text-purple-200 max-w-xl mx-auto font-medium">
            Select your city, customize your passes, fill attendee registration details, and get instant QR digital tickets.
          </p>
        </div>
      </section>

      {/* 2. City-Wise Event Switcher Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-7 relative z-20">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-purple-100 p-4 sm:p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Step 1: Select City */}
            <div className="flex-1">
              <label className="text-xs font-black text-slate-800 flex items-center gap-1.5 mb-1.5 uppercase tracking-wider">
                <MapPin size={14} className="text-purple-600" /> 1. Select City / Location
              </label>
              <select
                value={selectedFilterCity}
                onChange={(e) => setSelectedFilterCity(e.target.value)}
                className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-bold text-slate-700 outline-none focus:border-purple-600 focus:bg-white transition-all cursor-pointer"
              >
                <option value="all">📍 All Gujarat Cities ({events.length} Events)</option>
                {citiesList.map((city) => {
                  const count = events.filter((ev) => ev.city?.toLowerCase() === city.toLowerCase()).length;
                  return (
                    <option key={city} value={city}>
                      📍 {city} ({count} {count === 1 ? "Event" : "Events"})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Step 2: Select Event in this City */}
            <div className="flex-1">
              <label className="text-xs font-black text-slate-800 flex items-center gap-1.5 mb-1.5 uppercase tracking-wider">
                <Filter size={14} className="text-pink-600" /> 2. Select Event to Register
              </label>
              <select
                value={selectedEventId}
                onChange={(e) => handleEventSwitch(e.target.value)}
                className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-bold text-slate-700 outline-none focus:border-purple-600 focus:bg-white transition-all cursor-pointer"
              >
                {cityFilteredEvents.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} — ({ev.city || "Gujarat"}) [{ev.isFree || ev.price === 0 ? "FREE" : `Rs. ${ev.price}`}]
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Action to All Events */}
            <div className="flex items-end">
              <Link
                to="/Events"
                className="w-full md:w-auto bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold py-2.5 px-5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 border border-purple-200/60"
              >
                <ArrowLeft size={14} /> Browse Catalog
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Main Registration & Booking Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (7 Cols): Registration Form & Ticket Selection */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Form Card */}
            <form onSubmit={handleProceedRegistration} className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.06)] border border-slate-100 space-y-6">
              
              {/* Card Title */}
              <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Attendee Registration Form
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Please provide the attendee details for issuing the verified pass.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  <ShieldCheck size={14} /> Instant Pass
                </span>
              </div>

              {/* Attendee Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <User size={13} className="text-purple-600" /> Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Kasun Perera / Hardik Patel"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Mail size={13} className="text-purple-600" /> Email Address (Pass Delivery) *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="attendee@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
                  />
                </div>

                {/* Mobile Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Phone size={13} className="text-purple-600" /> WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
                  />
                </div>

                {/* City of Attendee */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <MapPin size={13} className="text-purple-600" /> Attendee City
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all cursor-pointer"
                  >
                    {citiesList.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* College / Organization */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Building2 size={13} className="text-purple-600" /> Organization / College
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleInputChange}
                    placeholder="e.g. Nirma Univ / TCS / Self"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-purple-600 focus:bg-white transition-all"
                  />
                </div>

              </div>

              {/* Ticket / Pass Tier Selector */}
              <div className="pt-2 border-t border-slate-100">
                <label className="text-xs font-black text-slate-800 block mb-3 uppercase tracking-wider">
                  Select Pass Category
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {availableTiers.map((tier, idx) => {
                    const isSelected = selectedTier === tier.name;
                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => handleTierSelect(tier)}
                        className={`p-3.5 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "border-purple-600 bg-purple-50/70 shadow-sm"
                            : "border-slate-200 bg-slate-50/60 hover:bg-slate-50"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">{tier.name}</span>
                            {isSelected && <Check size={14} className="text-purple-600" />}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{tier.label || "Access pass"}</p>
                        </div>
                        <p className="text-sm font-black text-purple-900 mt-2">
                          {tier.price === 0 ? "FREE" : `Rs. ${tier.price}`}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Counter & Promo Code */}
              <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                
                {/* Quantity */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">
                    Number of Passes
                  </label>
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-1 rounded-lg text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="text-sm font-black text-slate-900">{quantity} Pass{quantity > 1 ? "es" : ""}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="p-1 rounded-lg text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                {/* Promo Code Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">
                    Promo / Coupon Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="e.g. FESTIVE10"
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold uppercase text-slate-800 outline-none focus:border-purple-600"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </div>

              </div>

              {promoMessage && (
                <p className="text-xs font-bold text-emerald-600 bg-emerald-50 py-1.5 px-3 rounded-lg border border-emerald-200">
                  {promoMessage}
                </p>
              )}

              {/* Special Requirements */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Special Instructions / Food Preferences (Optional)
                </label>
                <input
                  type="text"
                  name="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={handleInputChange}
                  placeholder="e.g. Vegetarian refreshments, wheelchair assistance"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs font-medium text-slate-800 outline-none focus:border-purple-600"
                />
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2.5 pt-2">
                <input
                  type="checkbox"
                  id="agreedToTerms"
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleInputChange}
                  className="mt-0.5 accent-purple-600 rounded cursor-pointer"
                />
                <label htmlFor="agreedToTerms" className="text-xs text-slate-600 cursor-pointer">
                  I agree to the <Link to="/terms" className="text-purple-600 font-bold hover:underline">Terms & Conditions</Link> and confirm that attendee info provided is accurate.
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#ff1e6f] hover:bg-[#e0155d] text-white font-black py-4 px-6 rounded-2xl shadow-lg hover:shadow-pink-500/30 transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Confirming Registration...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Complete Registration ({finalPrice === 0 ? "FREE ENTRY" : `Rs. ${finalPrice}`})
                  </>
                )}
              </button>

            </form>

          </div>

          {/* Right Column (5 Cols): Selected Event Summary & Image Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Event Summary Card */}
            <div className="bg-white rounded-3xl p-6 shadow-[0_10px_35px_rgba(0,0,0,0.06)] border border-slate-100 space-y-5">
              
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Event Summary</span>
                <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider">
                  {event.city || "Gujarat"}
                </span>
              </div>

              {/* Image and Gallery */}
              <div className="space-y-2">
                <div className="h-48 sm:h-56 rounded-2xl overflow-hidden bg-slate-100 shadow-inner relative">
                  <img
                    src={selectedImage || event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {event.category}
                  </div>
                </div>

                {/* Thumbnails */}
                {galleryItems.length > 1 && (
                  <div className="flex gap-2 pt-1">
                    {galleryItems.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImage(img)}
                        className={`h-14 flex-1 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          selectedImage === img ? "border-purple-600 scale-95 shadow-sm" : "border-slate-100 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img src={img} alt="thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Event Title & Key Meta */}
              <div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  {event.title}
                </h3>
                <p className="text-xs font-semibold text-purple-700 mt-1">
                  {event.subtitle || event.tagLine}
                </p>
              </div>

              <div className="space-y-2 text-xs font-semibold text-slate-600 bg-purple-50/50 p-4 rounded-2xl border border-purple-100/60">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-purple-600 shrink-0" />
                  <span>{formattedDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-purple-600 shrink-0" />
                  <span>{event.time || "6:30 PM Onwards"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-purple-600 shrink-0" />
                  <span className="truncate">{event.location}</span>
                </div>
              </div>

              {/* Price Breakdown Calculation */}
              <div className="space-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                <div className="flex justify-between">
                  <span>Pass Tier:</span>
                  <span className="font-bold text-slate-800">{selectedTier}</span>
                </div>
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span className="font-bold text-slate-800">{quantity} Ticket(s)</span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-800">
                    {subTotal === 0 ? "FREE" : `Rs. ${subTotal}`}
                  </span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount ({appliedDiscount}%):</span>
                    <span>- Rs. {discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-200 pt-2">
                  <span>Total Payable:</span>
                  <span className="text-purple-900">
                    {finalPrice === 0 ? "FREE" : `Rs. ${finalPrice}`}
                  </span>
                </div>
              </div>

            </div>

            {/* Other Events in Same City */}
            {otherSameCityEvents.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800">
                    More in {event.city || "Gujarat"}
                  </h4>
                  <Link to={`/Events?city=${event.city || ""}`} className="text-xs font-bold text-purple-700 hover:underline">
                    View all
                  </Link>
                </div>
                <div className="space-y-3">
                  {otherSameCityEvents.map((ev) => (
                    <div
                      key={ev.id}
                      onClick={() => handleEventSwitch(ev.id)}
                      className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-3 cursor-pointer group"
                    >
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-bold text-slate-900 truncate group-hover:text-purple-700 transition-colors">
                          {ev.title}
                        </h5>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          📍 {ev.city} • {ev.isFree ? "FREE" : `Rs. ${ev.price}`}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-pink-600 bg-pink-50 px-2.5 py-1 rounded-lg shrink-0">
                        Switch
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* 4. Booking Confirmation Modal */}
      {bookingSuccess && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 text-center animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3 shadow-inner">
              <CheckCircle2 size={36} />
            </div>

            <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-1">
              Registration Confirmed!
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Your official pass for <strong className="text-slate-800">{bookingSuccess.eventTitle}</strong> has been generated.
            </p>

            {/* QR Pass Box */}
            <div className="bg-gradient-to-b from-purple-50 to-pink-50/50 rounded-2xl p-5 border border-purple-100 text-left space-y-3 mb-6">
              <div className="flex items-center justify-between border-b border-purple-200/60 pb-2.5">
                <div>
                  <p className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Pass Reference</p>
                  <p className="text-sm font-extrabold text-slate-900">#{bookingSuccess.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Pass Tier</p>
                  <p className="text-xs font-extrabold text-slate-900">{bookingSuccess.tierName} ({bookingSuccess.quantity})</p>
                </div>
              </div>

              {/* Attendee Info */}
              <div className="text-xs text-slate-700 space-y-1 pt-1">
                <p><span className="font-bold">Issued To:</span> {bookingSuccess.userName}</p>
                <p><span className="font-bold">Email:</span> {bookingSuccess.userEmail}</p>
                <p><span className="font-bold">Venue:</span> {bookingSuccess.location} ({bookingSuccess.city})</p>
                <p><span className="font-bold">Date:</span> {new Date(bookingSuccess.date).toLocaleDateString("en-GB")} | {bookingSuccess.time}</p>
              </div>

              {/* QR Code */}
              <div className="flex flex-col items-center justify-center py-2">
                {qrDataUrl && (
                  <img src={qrDataUrl} alt="QR Code" className="w-36 h-36 rounded-2xl shadow-md border-2 border-white" />
                )}
                <span className="text-[10px] font-bold text-purple-700 mt-2">
                  Gate Scan QR Code Ready
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadPDF}
                className="w-full sm:flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
              >
                <Download size={16} /> Download PDF Pass
              </button>
              <button
                type="button"
                onClick={() => navigate("/Dashboard?tab=history")}
                className="w-full sm:flex-1 btn-pink text-xs py-3.5 px-4 text-center cursor-pointer shadow-md"
              >
                View in My Passes
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setBookingSuccess(null);
                navigate("/Events");
              }}
              className="mt-4 text-xs font-bold text-slate-400 hover:text-slate-600 block mx-auto cursor-pointer"
            >
              Close & Browse More Events
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
