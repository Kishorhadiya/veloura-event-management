import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";
import { 
  QrCode, 
  Camera, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowLeft, 
  User, 
  Calendar, 
  MapPin, 
  Ticket,
  XCircle,
  FileSpreadsheet
} from "lucide-react";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";

function Scanner() {
  const navigate = useNavigate();
  const [scanMode, setScanMode] = useState("upload"); // upload, camera
  const [cameraActive, setCameraActive] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null); // null, success, error, duplicate
  const [verifiedTicket, setVerifiedTicket] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  
  const qrScannerRef = useRef(null);
  const fileInputRef = useRef(null);

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setVerificationResult(null);
    setCameraActive(true);
    setScanMode("camera");

    // Wait for the container element to render
    setTimeout(async () => {
      try {
        const scanner = new Html5Qrcode("reader");
        qrScannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 }
          },
          (decodedText) => {
            handleScanSuccess(decodedText);
            stopCamera();
          },
          (err) => {
            // Keep scanning, noop
          }
        );
      } catch (err) {
        console.error("Camera scan error", err);
        setErrorMessage("Camera access denied or device has no camera. Please use File Upload option.");
        setVerificationResult("error");
        setCameraActive(false);
      }
    }, 100);
  };

  const stopCamera = async () => {
    if (qrScannerRef.current && qrScannerRef.current.isScanning) {
      try {
        await qrScannerRef.current.stop();
      } catch (err) {
        console.error("Error stopping camera scan", err);
      }
    }
    setCameraActive(false);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setVerificationResult(null);
    
    // Create hidden reader element or instantiate Html5Qrcode
    try {
      const html5QrCode = new Html5Qrcode("hidden-reader");
      const decodedText = await html5QrCode.scanFile(file, true);
      handleScanSuccess(decodedText);
    } catch (err) {
      console.error("File QR parsing error", err);
      setErrorMessage("Could not detect a valid QR Code in this image. Please upload a clear QR Code file.");
      setVerificationResult("error");
    }
  };

  const handleScanSuccess = (decodedText) => {
    try {
      const ticketData = JSON.parse(decodedText);
      
      if (!ticketData.ticketId && !ticketData.bookingId) {
        setErrorMessage("Scanned code does not represent a valid FestiveFlow Ticket format.");
        setVerificationResult("error");
        return;
      }

      // Check bookings database in localStorage
      const allBookings = JSON.parse(localStorage.getItem("event_bookings") || "[]");
      const bookingIdx = allBookings.findIndex(b => b.id === ticketData.ticketId);

      if (bookingIdx === -1) {
        setErrorMessage(`Ticket ID ${ticketData.ticketId} not found in the booking registry.`);
        setVerificationResult("error");
        return;
      }

      const matchedBooking = allBookings[bookingIdx];

      if (matchedBooking.status === "Cancelled") {
        setErrorMessage("Verification failed: This booking has been cancelled and refunded.");
        setVerificationResult("error");
        return;
      }

      if (matchedBooking.status === "Confirmed" || matchedBooking.status === "Verified") {
        setVerifiedTicket(matchedBooking);
        setVerificationResult("duplicate");
        toast.info("Ticket is already Confirmed/Verified! 🎫");
        return;
      }

      // Confirm Booking
      matchedBooking.status = "Confirmed";
      allBookings[bookingIdx] = matchedBooking;
      localStorage.setItem("event_bookings", JSON.stringify(allBookings));

      setVerifiedTicket(matchedBooking);
      setVerificationResult("success");
      
      // Update wallet balance for verified fees or log entry if needed
      toast.success("Ticket verified and booking confirmed! 🎉");

    } catch (e) {
      console.error("Scan success parsing failure", e);
      setErrorMessage("QR Code format invalid. Expected a JSON ticket payload.");
      setVerificationResult("error");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 relative font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Background glow design */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-rose-600/5 rounded-full blur-[120px]" />
      </div>

      {/* Hidden reader required by html5-qrcode for file parsing */}
      <div id="hidden-reader" className="hidden" />

      <div className="max-w-xl mx-auto px-6 relative z-10 space-y-10">
        
        {/* Navigation back bar */}
        <div className="text-left">
          <Link
            to="/MyBookings"
            onClick={stopCamera}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 mb-8 transition-colors text-xs font-bold uppercase tracking-wider bg-white/5 border border-white/10 rounded-full px-5 py-2.5 group"
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
            <span>Go to My Tickets</span>
          </Link>
        </div>

        {/* Title */}
        <div className="text-center">
          <span className="text-amber-500 text-xs font-bold tracking-widest uppercase block mb-1.5">
            PLATINUM DOOR ACCESS CONTROL
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Credentials Scanner</h1>
          <p className="text-slate-400 text-xs mt-2 leading-relaxed">
            Verify tickets instantly by uploading a saved ticket QR image or scanning it using your device's camera.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-2 p-1.5 bg-slate-900/50 border border-white/5 rounded-2xl">
          <button
            onClick={() => {
              stopCamera();
              setScanMode("upload");
              setVerificationResult(null);
            }}
            className={`flex-1 py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              scanMode === "upload"
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Upload size={14} />
            <span>Upload QR Image</span>
          </button>
          
          <button
            onClick={() => {
              setVerificationResult(null);
              startCamera();
            }}
            className={`flex-1 py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              scanMode === "camera"
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Camera size={14} />
            <span>Device Camera</span>
          </button>
        </div>

        {/* Scanner Visual Container */}
        <div className="bg-slate-900/30 backdrop-blur-2xl border border-white/5 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden min-h-[300px] flex items-center justify-center relative">
          
          {scanMode === "upload" && (
            <div className="space-y-6 w-full py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
                <QrCode size={32} />
              </div>
              <div className="space-y-2">
                <span className="text-white font-extrabold text-sm block">Select Ticket QR File</span>
                <p className="text-slate-500 text-xs max-w-xs mx-auto leading-relaxed">
                  Upload the PNG or JPG QR Code generated after booking.
                </p>
              </div>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-6 rounded-xl border border-white/10 text-xs tracking-wider uppercase transition-colors cursor-pointer"
              >
                Choose QR Image
              </button>
              
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          )}

          {scanMode === "camera" && (
            <div className="w-full flex flex-col items-center">
              {cameraActive ? (
                <div className="relative w-full max-w-[280px] h-[280px] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
                  {/* Camera stream hook container */}
                  <div id="reader" className="w-full h-full object-cover" />
                  
                  {/* Green scanning laser animation */}
                  <div className="absolute top-0 inset-x-0 h-0.5 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-[scan_2s_ease-in-out_infinite] z-20 pointer-events-none" />
                </div>
              ) : (
                <div className="space-y-4 py-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-slate-900 border border-white/10 rounded-2xl flex items-center justify-center text-slate-500 animate-pulse">
                    <Camera size={28} />
                  </div>
                  <span className="text-slate-500 text-xs font-semibold">Camera scanner initializing...</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Verification Result Dialogs */}
        <AnimatePresence mode="wait">
          {verificationResult && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="text-left"
            >
              {/* Success Result */}
              {verificationResult === "success" && verifiedTicket && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-3xl p-6 space-y-4 relative overflow-hidden">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-extrabold text-base leading-tight">Ticket Verified Successfully!</h4>
                      <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase mt-0.5 block">Access Confirmed</span>
                    </div>
                  </div>

                  <div className="h-px bg-white/5 my-2" />

                  <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs font-semibold text-slate-400">
                    <div className="col-span-2">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Experience</span>
                      <strong className="text-white text-sm block mt-0.5">{verifiedTicket.eventTitle}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Attendee</span>
                      <span className="text-white block mt-0.5">{verifiedTicket.userName}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Pass ID</span>
                      <span className="text-white font-mono block mt-0.5">{verifiedTicket.id}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Seating Details</span>
                      <span className="text-amber-400 block mt-0.5">{verifiedTicket.tier} - {verifiedTicket.seats}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Dates</span>
                      <span className="text-white block mt-0.5">
                        {new Date(verifiedTicket.eventDate).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Duplicate/Already Verified Result */}
              {verificationResult === "duplicate" && verifiedTicket && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-6 space-y-4 relative overflow-hidden">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500/20 border border-amber-500/30 text-amber-500 rounded-full flex items-center justify-center shrink-0">
                      <AlertTriangle size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-extrabold text-base leading-tight">Already Verified Pass</h4>
                      <span className="text-[10px] font-mono font-bold text-amber-500 uppercase mt-0.5 block">Pass Code Validated</span>
                    </div>
                  </div>

                  <div className="h-px bg-white/5 my-2" />

                  <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs font-semibold text-slate-400">
                    <div className="col-span-2">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Experience</span>
                      <strong className="text-white text-sm block mt-0.5">{verifiedTicket.eventTitle}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Attendee</span>
                      <span className="text-white block mt-0.5">{verifiedTicket.userName}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Pass ID</span>
                      <span className="text-white font-mono block mt-0.5">{verifiedTicket.id}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Result */}
              {verificationResult === "error" && (
                <div className="bg-rose-500/10 border border-rose-500/30 rounded-3xl p-6 flex gap-3.5 items-start">
                  <div className="w-10 h-10 bg-rose-500/20 border border-rose-500/30 text-rose-400 rounded-full flex items-center justify-center shrink-0">
                    <XCircle size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-extrabold text-base leading-tight">Verification Failed</h4>
                    <p className="text-slate-400 text-xs leading-relaxed mt-1">
                      {errorMessage || "Invalid QR code credentials or ticket records missing."}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

export default Scanner;
