import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Monitor, Tablet, Phone, Film } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SCENES = [
  {
    id: 1,
    title: "Opening Scene",
    text: "VELOURA EVENT MANAGEMENT",
    tagline: "Creating Experiences. Crafting Memories.",
    voiceover: "Welcome to Veloura Event Management, where every celebration becomes a masterpiece and every moment turns into a lasting memory.",
    duration: 8000,
  },
  {
    id: 2,
    title: "Home Page Showcase",
    tagline: "EXPERIENCE SOVEREIGN DISCOVERY",
    voiceover: "Experience a modern event management platform designed to bring elegance, organization, and unforgettable experiences together.",
    duration: 8000,
    mockupType: "home"
  },
  {
    id: 3,
    title: "Premium Event Services",
    tagline: "CURATED EXPERIENCES",
    voiceover: "From weddings and corporate events to private celebrations and special occasions, Veloura helps transform ideas into extraordinary events.",
    duration: 8000,
    mockupType: "services"
  },
  {
    id: 4,
    title: "Create Event Workflow",
    tagline: "EFFORTLESS CREATION SYSTEM",
    voiceover: "Create and manage events effortlessly with an intuitive and beautifully crafted event creation experience.",
    duration: 8500,
    mockupType: "create-event"
  },
  {
    id: 5,
    title: "User Profile System",
    tagline: "VIP ACCOUNT CUSTOMIZATION",
    voiceover: "Manage your personal information, preferences, and event journey through a seamless profile experience.",
    duration: 8500,
    mockupType: "profile"
  },
  {
    id: 6,
    title: "The Vision & Legacy",
    tagline: "EXECUTIVE SOVEREIGNTY",
    voiceover: "Built with passion and creativity, Veloura Event Management combines luxury design with practical event planning solutions.",
    duration: 8500,
    mockupType: "about"
  },
  {
    id: 7,
    title: "Mobile Responsive Design",
    tagline: "FLAWLESS ACROSS ALL SCREEN SIZES",
    voiceover: "Designed to perform flawlessly across all devices, ensuring a smooth and responsive experience everywhere.",
    duration: 8000,
    mockupType: "responsive"
  },
  {
    id: 8,
    title: "Website Features Montage",
    tagline: "ULTRA PREMIUM BRAND SUITE",
    voiceover: "Every detail has been carefully designed to deliver a professional, modern, and luxurious event management experience.",
    duration: 9000,
    mockupType: "montage"
  },
  {
    id: 9,
    title: "Closing Sequence",
    text: "VELOURA EVENT MANAGEMENT",
    tagline: "Where exceptional events begin.",
    voiceover: "Veloura Event Management. Where exceptional events begin.",
    duration: 8000,
  }
];

export default function Trailer() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const synthVoiceRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [audioStarted, setAudioStarted] = useState(false);

  const currentScene = SCENES[currentSceneIdx];

  // Golden Particle Physics Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = 120;
    const particles = [];

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 3.5 + 0.5;
        this.speedY = -(Math.random() * 1.5 + 0.5);
        this.speedX = Math.random() * 0.8 - 0.4;
        this.opacity = Math.random() * 0.7 + 0.15;
        this.hue = Math.random() * 15 + 35; // Gold hues (35-50)
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        // Horizontal wave motion
        this.x += Math.sin(this.y * 0.01) * 0.2;

        if (this.y < -20 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 85%, 60%, ${this.opacity})`;
        ctx.shadowBlur = this.size * 3;
        ctx.shadowColor = `hsla(45, 100%, 50%, 0.8)`;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 8, 22, 0.15)'; // Dark luxury background blur trail
      ctx.fillRect(0, 0, width, height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Text-To-Speech Narration Generator (Simulating professional luxury female voice)
  const speakVoiceover = (text) => {
    if (isMuted || !window.speechSynthesis) return;
    
    // Cancel ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Search for a premium female voice (like Google UK English Female, Microsoft Zira, Safari Samantha)
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => 
      (voice.name.includes("Female") || voice.name.includes("Google US English") || voice.name.includes("Samantha") || voice.name.includes("Hazel") || voice.name.includes("Zira")) && 
      voice.lang.startsWith("en")
    ) || voices.find(voice => voice.lang.startsWith("en"));
    
    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }
    
    // Luxury pacing (elegant, confident, slightly slower)
    utterance.rate = 0.88; 
    utterance.pitch = 1.05; // pleasant pitch
    utterance.volume = 1.0;
    
    window.speechSynthesis.speak(utterance);
    synthVoiceRef.current = utterance;
  };

  // Sound & Speech Control Sync Loop
  useEffect(() => {
    let timer;
    let progressInterval;
    const scene = SCENES[currentSceneIdx];

    if (isPlaying) {
      // Trigger Voice Narration
      speakVoiceover(scene.voiceover);

      // Scene duration timer
      timer = setTimeout(() => {
        if (currentSceneIdx < SCENES.length - 1) {
          setCurrentSceneIdx(prev => prev + 1);
          setProgress(0);
        } else {
          // Wrap up / loop
          setIsPlaying(false);
          setCurrentSceneIdx(0);
          setProgress(0);
          if (window.speechSynthesis) window.speechSynthesis.cancel();
        }
      }, scene.duration);

      // Progress bar loop
      const startTime = Date.now();
      progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const currentPct = Math.min((elapsed / scene.duration) * 100, 100);
        setProgress(currentPct);
      }, 30);
    }

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [isPlaying, currentSceneIdx]);

  // Audio track trigger
  const togglePlay = () => {
    const audio = audioRef.current;
    
    if (!audioStarted) {
      if (audio) {
        audio.src = "https://assets.mixkit.co/music/preview/mixkit-epic-cinematic-trailer-1662.mp3";
        audio.loop = true;
        audio.volume = 0.35;
        audio.play().catch(e => console.log("Audio autoplay block handled."));
      }
      setAudioStarted(true);
    } else {
      if (audio) {
        if (!isPlaying) audio.play().catch(e => {});
        else audio.pause();
      }
    }

    if (isPlaying) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = !isMuted;
    }
    if (!isMuted) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } else {
      speakVoiceover(currentScene.voiceover);
    }
    setIsMuted(!isMuted);
  };

  const restartTrailer = () => {
    setCurrentSceneIdx(0);
    setProgress(0);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => {});
    }
    
    setIsPlaying(true);
  };

  // Ensure speech voices are loaded
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  return (
    <div className="relative w-screen h-screen bg-[#050816] text-white overflow-hidden z-[100] flex flex-col items-center justify-center font-sans">
      
      {/* Golden Particle Canvas layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />
      
      {/* Real-time Cinematic Sound Layer */}
      <audio ref={audioRef} />

      {/* Atmospheric lighting overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,8,22,0.95)_95%)] pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 pointer-events-none z-10" />

      {/* Main Theatrical Screen Viewport */}
      <div className="relative z-20 w-full max-w-6xl aspect-video md:max-h-[75vh] px-4 md:px-0 flex flex-col justify-between items-center h-full max-h-screen py-10">
        
        {/* Header Bar */}
        <header className="w-full flex items-center justify-between px-6 py-2 border-b border-amber-500/10 backdrop-blur-md bg-black/35 rounded-2xl relative">
          <div className="flex items-center gap-3">
            <Film className="text-amber-500 animate-pulse" size={18} />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-350">Veloura Brand Experience</span>
          </div>
          <button 
            onClick={() => {
              if (window.speechSynthesis) window.speechSynthesis.cancel();
              navigate("/Dashboard");
            }}
            className="text-[10px] font-bold tracking-widest text-slate-400 hover:text-amber-400 uppercase transition-colors"
          >
            ← Exit Theater
          </button>
        </header>

        {/* Cinematic Presentation Stage */}
        <div className="flex-1 w-full flex flex-col items-center justify-center relative overflow-hidden my-6">
          <AnimatePresence mode="wait">
            
            {/* SCENE 1 & 9: Opening and Closing Logo Sequences */}
            {(currentScene.id === 1 || currentScene.id === 9) && (
              <motion.div
                key={`sequence-${currentScene.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                className="text-center space-y-6 relative"
              >
                <div className="absolute -inset-10 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
                <motion.div
                  initial={{ rotate: -5, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="w-24 h-24 rounded-full mx-auto p-[2px] bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 shadow-[0_0_60px_rgba(245,158,11,0.3)]"
                >
                  <img src="/veloura-logo.jpg" alt="Veloura Logo" className="w-full h-full rounded-full object-cover border-4 border-[#050816]" />
                </motion.div>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[0.25em] text-white leading-none">
                  {currentScene.text || "VELOURA"}
                </h1>
                <p className="text-xs sm:text-sm font-bold tracking-[0.5em] text-amber-400 uppercase">
                  {currentScene.tagline}
                </p>
              </motion.div>
            )}

            {/* SCENE 2: Home Page Spotlight */}
            {currentScene.mockupType === "home" && (
              <motion.div
                key="scene-home"
                initial={{ opacity: 0, rotateX: 20, y: 40 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: -20, y: -40 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-full max-w-3xl aspect-[16/10] rounded-2xl border border-amber-500/20 bg-[#0A0F1F] shadow-[0_0_80px_rgba(245,158,11,0.08)] overflow-hidden flex flex-col"
                style={{ perspective: "1000px" }}
              >
                {/* Mockup browser bar */}
                <div className="bg-slate-950 border-b border-slate-900 px-4 py-3 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <div className="bg-slate-900 border border-slate-800 rounded px-4 py-0.5 text-[9px] text-slate-500 w-64 text-center mx-auto">
                    veloura.in/home
                  </div>
                </div>
                {/* Mockup Screen content */}
                <div className="flex-1 overflow-hidden relative flex flex-col justify-center items-center p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-950/20 via-[#050816] to-[#050816]">
                  <div className="text-center space-y-4 max-w-lg mb-8">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Sovereign Experiences</span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Elite Concerts & Tech Summits</h2>
                    <p className="text-xs text-slate-400">Discover premium festivals, VIP tickets, and custom concierge services.</p>
                  </div>
                  {/* Mockup Newsletter Box */}
                  <div className="bg-slate-900/60 border border-amber-500/25 rounded-2xl p-6 text-center max-w-md w-full shadow-lg">
                    <p className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-2">Join the Inner Circle</p>
                    <input readOnly value="vip.patron@executive.com" className="w-full text-center bg-black/60 border border-slate-800 rounded-lg py-2 text-xs mb-3 text-slate-300" />
                    <div className="flex justify-center gap-2">
                      <button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white text-[9px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg">Accept</button>
                      <button className="bg-slate-950 border border-slate-850 text-[9px] text-slate-400 px-4 py-2 rounded-lg">Reject</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 3: CURATED CATEGORIES */}
            {currentScene.mockupType === "services" && (
              <motion.div
                key="scene-services"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
              >
                {[
                  { name: "Music Concerts", desc: "VIP Passes & Backstage Access", img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=400" },
                  { name: "Tech Summits", desc: "Executive Private Networking", img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=400" },
                  { name: "Food Festivals", desc: "Fine Dining & Elite Tastings", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400" },
                  { name: "Private Galas", desc: "Bespoke Royal Celebrations", img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=400" }
                ].map((cat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="relative overflow-hidden rounded-xl border border-white/5 aspect-[3/4] group shadow-lg"
                  >
                    <img src={cat.img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105 group-hover:scale-100 transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-4">
                      <p className="text-sm font-bold text-white tracking-tight">{cat.name}</p>
                      <p className="text-[9px] text-amber-500 uppercase tracking-widest mt-1">{cat.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* SCENE 4: CREATE EVENT PAGE */}
            {currentScene.mockupType === "create-event" && (
              <motion.div
                key="scene-create"
                initial={{ opacity: 0, rotateY: -15, scale: 0.95 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 15, scale: 0.95 }}
                transition={{ duration: 1 }}
                className="w-full max-w-3xl aspect-[16/10] rounded-2xl border border-amber-500/20 bg-[#0A0F1F] shadow-2xl overflow-hidden flex flex-col"
              >
                <div className="bg-slate-950 border-b border-slate-900 px-4 py-3 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <div className="bg-slate-900 border border-slate-800 rounded px-4 py-0.5 text-[9px] text-slate-500 w-64 text-center mx-auto">
                    veloura.in/create-event
                  </div>
                </div>
                {/* Form Content Mockup */}
                <div className="flex-1 overflow-hidden p-6 relative bg-gradient-to-b from-[#101A2F]/50 to-[#050816]/95">
                  <div className="text-center mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-amber-400">Create Premium Event</h3>
                    <p className="text-[10px] text-slate-450">Launch your sovereign experience to the world.</p>
                  </div>
                  {/* Dual Column grid layout in mockup */}
                  <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto pt-2">
                    <div className="space-y-1">
                      <div className="w-16 h-2 bg-slate-800 rounded" />
                      <div className="h-8 bg-slate-950 border border-slate-850 rounded-lg flex items-center px-3 text-[10px] text-slate-350">Royal Gala Concert 2027</div>
                    </div>
                    <div className="space-y-1">
                      <div className="w-16 h-2 bg-slate-800 rounded" />
                      <div className="h-8 bg-slate-950 border border-slate-850 rounded-lg flex items-center px-3 text-[10px] text-slate-350">VIP Concert Arena</div>
                    </div>
                    <div className="col-span-2 space-y-1">
                      <div className="w-24 h-2 bg-slate-800 rounded" />
                      <div className="h-12 bg-slate-950 border border-slate-850 rounded-lg flex items-start p-3 text-[10px] text-slate-350">Exclusive high-fidelity sound, backstage catering, and luxury red carpet...</div>
                    </div>
                    <div className="space-y-1">
                      <div className="w-16 h-2 bg-slate-800 rounded" />
                      <div className="h-8 bg-slate-950 border border-slate-850 rounded-lg flex items-center px-3 text-[10px] text-slate-350">₹ 7,500</div>
                    </div>
                    <div className="space-y-1">
                      <div className="w-16 h-2 bg-slate-800 rounded" />
                      <div className="h-8 bg-slate-950 border border-slate-850 rounded-lg flex items-center px-3 text-[10px] text-slate-350">1,500 Tickets</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 5: PROFILE SYSTEM */}
            {currentScene.mockupType === "profile" && (
              <motion.div
                key="scene-profile"
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.08, y: -30 }}
                transition={{ duration: 1 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full max-w-4xl"
              >
                {/* Profile Card Mockup */}
                <div className="md:col-span-5 bg-gradient-to-b from-[#101A2F] to-[#050816] border border-amber-500/20 rounded-2xl p-6 text-center space-y-4">
                  <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-tr from-amber-400 to-rose-500 p-0.5 shadow-lg">
                    <div className="w-full h-full rounded-full bg-slate-950 border-2 border-slate-950 flex items-center justify-center text-xl font-bold">KH</div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold">Kishor Hadiya</h4>
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/25 px-2 py-0.5 rounded-full inline-block mt-1">VIP Patron</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-left pt-2">
                    <div className="bg-black/30 p-2.5 rounded-lg border border-white/5">
                      <p className="text-[14px] font-bold">12</p>
                      <p className="text-[8px] text-slate-500 uppercase tracking-widest mt-0.5">Tickets Booked</p>
                    </div>
                    <div className="bg-black/30 p-2.5 rounded-lg border border-white/5">
                      <p className="text-[14px] font-bold">₹75K</p>
                      <p className="text-[8px] text-slate-500 uppercase tracking-widest mt-0.5">Total Spending</p>
                    </div>
                  </div>
                </div>

                {/* Profile Form Categories Mockup */}
                <div className="md:col-span-7 bg-[#101A2F]/60 border border-white/[0.06] rounded-2xl p-6 space-y-4">
                  <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest">VIP Account Profile</h4>
                  
                  <div className="space-y-2">
                    {[
                      { title: "Personal Information", items: "Full Name, Profession, Secure Email, Contact" },
                      { title: "Location Information", items: "Country, State, Local Coordinate, Street Address" },
                      { title: "About Me biography", items: "Bespoke biography context for hosts & concierge" },
                      { title: "Change Password & Security", items: "Credential hashes, authentication records" }
                    ].map((sec, i) => (
                      <div key={i} className="flex justify-between items-center bg-[#050816]/75 border border-white/[0.04] p-3 rounded-xl hover:border-amber-500/20 transition-all">
                        <div>
                          <p className="text-xs font-bold text-white">{sec.title}</p>
                          <p className="text-[8px] text-slate-500 mt-0.5">{sec.items}</p>
                        </div>
                        <span className="text-[9px] font-bold text-emerald-400">Verified</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 6: ABOUT PAGE EXECUTIVE PANEL */}
            {currentScene.mockupType === "about" && (
              <motion.div
                key="scene-about"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1 }}
                className="w-full max-w-4xl space-y-6"
              >
                <div className="text-center">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-500">Executive Visionaries</span>
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-white mt-2">Veloura Leadership</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto pt-4">
                  {[
                    { name: "Kishor Hadiya", role: "Founder & CEO", img: "/kishor.jpeg", bio: "A visionary entrepreneur dedicated to redefining elite events, building highly responsive luxury systems, and crafting memorable brand narratives." },
                    { name: "Yogesh", role: "Co-Founder & CTO", img: "/yogesh.jpeg", bio: "An advanced systems architect specializing in scaling high-performance React web systems, secure transactional networks, and luxurious user interfaces." }
                  ].map((leader, i) => (
                    <div key={i} className="bg-slate-900/60 border border-white/[0.06] rounded-2xl p-5 flex gap-5 items-start hover:border-amber-500/20 transition-all shadow-xl">
                      <div className="w-16 h-16 rounded-full shrink-0 p-0.5 bg-gradient-to-tr from-amber-400 to-rose-500">
                        <img src={leader.img} alt={leader.name} className="w-full h-full rounded-full object-cover border border-[#050816]" onError={(e) => {
                          e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${leader.name}&backgroundColor=050816&textColor=f59e0b`;
                        }} />
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="text-sm font-bold text-white">{leader.name}</h4>
                        <p className="text-[8px] font-bold uppercase tracking-wider text-amber-500">{leader.role}</p>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{leader.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* SCENE 7: RESPONSIVE SCREEN RESIZER */}
            {currentScene.mockupType === "responsive" && (
              <motion.div
                key="scene-resp"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1 }}
                className="flex items-end justify-center gap-8 w-full max-w-4xl"
              >
                {/* Desktop View */}
                <div className="hidden md:flex flex-col items-center gap-2">
                  <div className="w-64 aspect-[16/10] rounded-xl border border-white/10 bg-slate-900 overflow-hidden relative shadow-lg flex items-center justify-center p-3">
                    <Monitor size={44} className="text-amber-500/20 absolute" />
                    <div className="relative z-10 text-center space-y-1.5">
                      <div className="w-20 h-1.5 bg-amber-500 rounded mx-auto" />
                      <div className="w-28 h-1 bg-slate-800 rounded mx-auto" />
                      <div className="grid grid-cols-2 gap-1 w-28 pt-1">
                        <div className="h-6 bg-slate-950 border border-slate-850 rounded" />
                        <div className="h-6 bg-slate-950 border border-slate-850 rounded" />
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Desktop View</span>
                </div>

                {/* Tablet View */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-40 aspect-[3/4] rounded-xl border border-white/10 bg-slate-900 overflow-hidden relative shadow-lg flex items-center justify-center p-3">
                    <Tablet size={36} className="text-amber-500/20 absolute" />
                    <div className="relative z-10 text-center space-y-1.5">
                      <div className="w-12 h-1.5 bg-amber-500 rounded mx-auto" />
                      <div className="w-20 h-1 bg-slate-800 rounded mx-auto" />
                      <div className="h-20 w-24 bg-slate-950 border border-slate-850 rounded pt-1 mx-auto" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tablet View</span>
                </div>

                {/* Mobile View */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-28 aspect-[9/16] rounded-xl border border-white/10 bg-slate-900 overflow-hidden relative shadow-lg flex items-center justify-center p-3">
                    <Phone size={28} className="text-amber-500/20 absolute" />
                    <div className="relative z-10 text-center space-y-1.5 w-full">
                      <div className="w-8 h-1.5 bg-amber-500 rounded mx-auto" />
                      <div className="w-16 h-1 bg-slate-800 rounded mx-auto" />
                      <div className="space-y-1 pt-1 w-full">
                        <div className="h-4 bg-slate-950 border border-slate-850 rounded" />
                        <div className="h-4 bg-slate-950 border border-slate-850 rounded" />
                        <div className="h-4 bg-slate-950 border border-slate-850 rounded" />
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Mobile View</span>
                </div>
              </motion.div>
            )}

            {/* SCENE 8: FAST DYNAMIC MONTAGE */}
            {currentScene.mockupType === "montage" && (
              <motion.div
                key="scene-montage"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1 }}
                className="relative w-full max-w-2xl aspect-video rounded-2xl border border-amber-500/20 overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-[#0A0F1F]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.1),transparent_70%)] pointer-events-none" />
                
                {/* Simulated fast clip loop */}
                <div className="w-full h-full flex flex-col justify-center items-center p-8 text-center space-y-4">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="w-12 h-12 rounded-full border border-dashed border-amber-500 flex items-center justify-center"
                  >
                    <Sparkles className="text-amber-500" size={20} />
                  </motion.div>
                  <h4 className="text-lg font-black tracking-widest">Sovereign Performance Suite</h4>
                  <div className="flex gap-2 justify-center pt-2">
                    <span className="px-3 py-1 rounded bg-black/60 border border-white/5 text-[9px] uppercase tracking-widest font-bold">Forms</span>
                    <span className="px-3 py-1 rounded bg-black/60 border border-white/5 text-[9px] uppercase tracking-widest font-bold">Redirects</span>
                    <span className="px-3 py-1 rounded bg-black/60 border border-white/5 text-[9px] uppercase tracking-widest font-bold">Profile</span>
                    <span className="px-3 py-1 rounded bg-black/60 border border-white/5 text-[9px] uppercase tracking-widest font-bold">Responsive</span>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Cinematic Title/Subtitles & Voice Narration display */}
        <div className="w-full text-center space-y-4 px-6 relative z-10 select-none">
          <div className="min-h-[50px] flex items-center justify-center px-4 py-2.5 rounded-2xl bg-black/40 border border-white/[0.04] backdrop-blur-md max-w-2xl mx-auto shadow-lg">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-300 leading-relaxed max-w-xl text-center">
              "{currentScene.voiceover}"
            </p>
          </div>
          <div className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.25em]">
            Scene {currentScene.id} of {SCENES.length}: {currentScene.title}
          </div>
        </div>

        {/* Video Player Theatrical Control Overlay */}
        <footer className="w-full flex flex-col items-center gap-4 mt-6">
          
          {/* Seek progress timeline */}
          <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden relative shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-full transition-all duration-30" 
              style={{ width: `${progress}%` }} 
            />
          </div>

          <div className="w-full flex items-center justify-between px-6 py-3 rounded-2xl border border-white/[0.06] bg-black/35 backdrop-blur-md">
            {/* Play/Pause & Restart controls */}
            <div className="flex items-center gap-4">
              <button 
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white flex items-center justify-center transition-all shadow-lg shadow-amber-500/10"
                aria-label={isPlaying ? "Pause Trailer" : "Play Trailer"}
              >
                {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
              </button>
              <button 
                onClick={restartTrailer}
                className="w-8 h-8 rounded-full border border-slate-700/60 bg-slate-900/30 text-slate-400 hover:text-white hover:border-slate-500 flex items-center justify-center transition-all"
                title="Replay Trailer"
              >
                <RotateCcw size={13} />
              </button>
            </div>

            {/* Subtitle/Text Status */}
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 animate-pulse">
              {isPlaying ? "Cinematic Projection Active..." : "Trailer Standing By..."}
            </span>

            {/* Mute/Volume controller */}
            <button 
              onClick={toggleMute}
              className="w-8 h-8 rounded-full border border-slate-700/60 bg-slate-900/30 text-slate-400 hover:text-white hover:border-slate-500 flex items-center justify-center transition-all"
              aria-label={isMuted ? "Unmute Voiceover" : "Mute Voiceover"}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
