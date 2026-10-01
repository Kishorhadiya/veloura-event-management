import React, { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { toast } from "react-toastify";

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("Doe");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+94 760123456");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) {
      toast.warning("Please fill in the required contact fields.");
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      toast.success("Your message has been sent successfully! Our team will respond shortly.");
      setFirstName("");
      setMessage("");
    }, 1000);
  };

  const subjectOptions = [
    "General Inquiry",
    "Ticket Support",
    "Host Event",
    "Technical Issue"
  ];

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-24">
      
      {/* 1. Header Banner matching Contact us.jpg */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-36 pb-20 px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10 space-y-2">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            Contact US
          </h1>
          <p className="text-sm sm:text-base text-purple-200/90 font-medium">
            Any question or remarks? Just write us a message!
          </p>
        </div>
      </section>

      {/* 2. Main 2-Part Card matching Contact us.jpg */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12">
        <div className="bg-white rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden p-3 sm:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Card: Purple Gradient Contact Info */}
            <div className="lg:col-span-5 relative rounded-2xl bg-gradient-to-br from-[#8b24b2] via-[#751b9e] to-[#5b1082] p-8 sm:p-10 text-white flex flex-col justify-between overflow-hidden shadow-lg">
              
              {/* Decorative background circles */}
              <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute bottom-20 -right-4 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />

              <div className="space-y-3 relative z-10">
                <h3 className="text-2xl font-black tracking-tight text-white">
                  Contact Information
                </h3>
                <p className="text-xs text-purple-200 font-normal">
                  Say something to start a live chat!
                </p>
              </div>

              {/* Contact Details List */}
              <div className="space-y-7 py-12 relative z-10 text-xs sm:text-sm font-medium text-purple-100">
                
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-white" />
                  </div>
                  <span>+91 79 2658 0001 / +91 98765 43210</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-white" />
                  </div>
                  <span>support@festiveflow.com</span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={16} className="text-white" />
                  </div>
                  <span className="leading-relaxed">
                    FestiveFlow Hub, SG Highway, Bodakdev, Ahmedabad, Gujarat 380054, India
                  </span>
                </div>

              </div>

              {/* Social Media Circular Badges */}
              <div className="flex items-center gap-3 relative z-10 pt-4">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-300 text-purple-950 flex items-center justify-center font-bold text-xs transition-transform hover:scale-110 shadow"
                  aria-label="Twitter"
                >
                  𝕏
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white hover:bg-purple-100 text-purple-900 flex items-center justify-center font-bold text-xs transition-transform hover:scale-110 shadow"
                  aria-label="Instagram"
                >
                  📷
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-300 text-purple-950 flex items-center justify-center font-bold text-xs transition-transform hover:scale-110 shadow"
                  aria-label="Discord"
                >
                  💬
                </a>
              </div>

            </div>

            {/* Right Form: Clean Underline Inputs */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* First & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">First Name</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="John"
                      className="w-full border-b border-slate-300 focus:border-purple-600 py-2 text-sm text-slate-800 outline-none transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Last Name</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Doe"
                      className="w-full border-b border-slate-300 focus:border-purple-600 py-2 text-sm text-slate-800 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Email & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@gmail.com"
                      className="w-full border-b border-slate-300 focus:border-purple-600 py-2 text-sm text-slate-800 outline-none transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 760123456"
                      className="w-full border-b border-slate-300 focus:border-purple-600 py-2 text-sm text-slate-800 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Select Subject? Radio Buttons */}
                <div className="space-y-3 pt-2">
                  <label className="text-xs font-bold text-slate-900 block">Select Subject?</label>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {subjectOptions.map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="contact_subject"
                          value={opt}
                          checked={subject === opt}
                          onChange={() => setSubject(opt)}
                          className="accent-purple-700 w-4 h-4 cursor-pointer"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="space-y-1 pt-2">
                  <label className="text-xs font-bold text-slate-700 block">Message</label>
                  <textarea
                    rows="3"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message.."
                    className="w-full border-b border-slate-300 focus:border-purple-600 py-2 text-sm text-slate-800 outline-none transition-colors resize-none"
                    required
                  />
                </div>

                {/* Send Message Pink Button with Paper Airplane trail */}
                <div className="relative pt-4 text-right">
                  
                  {/* Dotted vector trail graphic */}
                  <div className="hidden sm:block absolute left-10 -bottom-2 w-48 pointer-events-none opacity-40">
                    <svg viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10 35 C 50 35, 70 10, 140 10"
                        stroke="#9333ea"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <polygon points="140,5 150,10 140,15" fill="#9333ea" />
                    </svg>
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="btn-pink px-10 py-3.5 text-xs font-black shadow-lg disabled:opacity-50 cursor-pointer"
                  >
                    {isSending ? "Sending..." : "Send Message"}
                  </button>
                </div>

              </form>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}