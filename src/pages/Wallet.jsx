// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { 
//   IndianRupee, 
//   ArrowUpRight, 
//   ArrowDownLeft, 
//   TrendingUp, 
//   CreditCard, 
//   Clock, 
//   Plus, 
//   ShieldCheck, 
//   RefreshCw,
//   Wallet as WalletIcon
// } from "lucide-react";
// import { toast } from "react-toastify";
// import { motion } from "framer-motion";

// function Wallet() {
//   const [balance, setBalance] = useState(15000);
//   const [transactions, setTransactions] = useState([]);

//   useEffect(() => {
//     // Load Wallet Balance
//     const storedBalance = localStorage.getItem("event_wallet_balance");
//     if (storedBalance !== null) {
//       setBalance(Number(storedBalance));
//     } else {
//       localStorage.setItem("event_wallet_balance", "15000");
//       setBalance(15000);
//     }

//     // Load Transactions
//     const storedTx = localStorage.getItem("event_wallet_transactions");
//     if (storedTx) {
//       setTransactions(JSON.parse(storedTx));
//     } else {
//       const initialTx = [
//         {
//           id: "TXN-" + Math.floor(100000 + Math.random() * 900000),
//           type: "credit",
//           amount: 15000,
//           desc: "Veloura Signup Welcome Bonus",
//           date: new Date().toLocaleDateString("en-IN", {
//             year: "numeric",
//             month: "short",
//             day: "numeric",
//             hour: "2-digit",
//             minute: "2-digit"
//           })
//         }
//       ];
//       localStorage.setItem("event_wallet_transactions", JSON.stringify(initialTx));
//       setTransactions(initialTx);
//     }
//   }, []);

//   const handleReload = (amount) => {
//     const newBalance = balance + amount;
//     setBalance(newBalance);
//     localStorage.setItem("event_wallet_balance", String(newBalance));

//     const newTx = {
//       id: "TXN-" + Math.floor(100000 + Math.random() * 900000),
//       type: "credit",
//       amount: amount,
//       desc: "Instant Wallet Deposit Reload",
//       date: new Date().toLocaleDateString("en-IN", {
//         year: "numeric",
//         month: "short",
//         day: "numeric",
//         hour: "2-digit",
//         minute: "2-digit"
//       })
//     };

//     const updatedTx = [newTx, ...transactions];
//     setTransactions(updatedTx);
//     localStorage.setItem("event_wallet_transactions", JSON.stringify(updatedTx));

//     toast.success(`₹${amount.toLocaleString("en-IN")} deposited successfully! 💳`);
//   };

//   return (
//     <div className="min-h-screen bg-black text-white pt-24 pb-20 relative font-sans selection:bg-amber-500 selection:text-black">
      
//       {/* Background glow design */}
//       <div className="absolute inset-0 pointer-events-none z-0">
//         <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[130px]" />
//         <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-rose-600/5 rounded-full blur-[120px]" />
//       </div>

//       <div className="max-w-5xl mx-auto px-6 relative z-10 space-y-10">
        
//         {/* Header */}
//         <div className="text-left border-b border-white/10 pb-6">
//           <span className="text-amber-500 text-xs font-bold tracking-widest uppercase block mb-1">
//             VELOURA SECURE PAYMENTS
//           </span>
//           <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">My Digital Wallet</h1>
//           <p className="text-slate-400 text-sm mt-2">Manage your instant refunds, reload mock credits, and check transaction logs.</p>
//         </div>

//         {/* Top summary row: balance card + quick reloads */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
//           {/* Card visual */}
//           <div className="md:col-span-7">
//             <motion.div 
//               whileHover={{ scale: 1.01 }}
//               className="relative rounded-3xl p-8 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-slate-950/80 border border-white/15 h-64 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
//             >
//               {/* Card Holographic glows */}
//               <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full blur-2xl group-hover:from-amber-500/20 transition-all duration-700" />
//               <div className="absolute bottom-0 left-0 w-36 h-36 bg-gradient-to-tr from-rose-600/5 to-transparent rounded-full blur-2xl" />

//               <div className="flex justify-between items-start">
//                 <div className="flex items-center gap-2">
//                   <WalletIcon size={20} className="text-amber-500" />
//                   <span className="text-xs font-black tracking-widest text-slate-400 uppercase">VELOURA PLATINUM CARD</span>
//                 </div>
//                 <ShieldCheck size={24} className="text-emerald-500" />
//               </div>

//               <div>
//                 <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Wallet Balance</span>
//                 <span className="text-4xl sm:text-5xl font-black text-white font-mono leading-none tracking-tight block mt-1.5">
//                   ₹{balance.toLocaleString("en-IN")}
//                 </span>
//               </div>

//               <div className="flex justify-between items-end border-t border-white/5 pt-4">
//                 <div>
//                   <span className="text-[8px] text-slate-500 uppercase tracking-widest block">Card Holder</span>
//                   <span className="text-white text-xs font-bold font-mono tracking-wide mt-1 block uppercase">
//                     {user?.name || "Veloura Client"}
//                   </span>
//                 </div>
//                 <div>
//                   <span className="text-[8px] text-slate-500 uppercase tracking-widest block">Status</span>
//                   <span className="text-emerald-400 text-xs font-black tracking-wide mt-1 block uppercase">ACTIVE</span>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* Quick reload panel */}
//           <div className="md:col-span-5 bg-slate-900/35 border border-white/5 rounded-3xl p-6 flex flex-col justify-between text-left shadow-lg">
//             <div>
//               <h3 className="text-lg font-extrabold text-white">Reload Virtual Credits</h3>
//               <p className="text-slate-500 text-xs mt-1.5 leading-relaxed leading-normal">
//                 This platform uses simulated currency to demonstrate real-time wallet debits and cancellation refunds. Click a reload tier below.
//               </p>
//             </div>

//             <div className="grid grid-cols-2 gap-3 mt-6">
//               <button
//                 onClick={() => handleReload(5000)}
//                 className="bg-white/5 hover:bg-white/10 hover:border-amber-500/30 text-white font-bold py-3.5 px-4 rounded-xl border border-white/10 text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
//               >
//                 <Plus size={14} className="text-amber-500" />
//                 <span>+ ₹5,000</span>
//               </button>
              
//               <button
//                 onClick={() => handleReload(10000)}
//                 className="bg-white/5 hover:bg-white/10 hover:border-amber-500/30 text-white font-bold py-3.5 px-4 rounded-xl border border-white/10 text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
//               >
//                 <Plus size={14} className="text-amber-500" />
//                 <span>+ ₹10,000</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Transaction History Table */}
//         <div className="space-y-4 text-left">
//           <div className="flex items-center gap-2 pb-2">
//             <Clock size={18} className="text-amber-500" />
//             <h2 className="text-xl font-bold tracking-tight text-white">Transaction History</h2>
//           </div>

//           <div className="bg-slate-900/30 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
//             {transactions.length === 0 ? (
//               <div className="p-12 text-center text-slate-500 text-sm">
//                 No ledger transactions logged.
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full text-left border-collapse text-xs">
//                   <thead>
//                     <tr className="border-b border-white/5 bg-slate-950/50 text-[10px] text-slate-500 uppercase tracking-widest font-black">
//                       <th className="py-4 px-6">Transaction ID</th>
//                       <th className="py-4 px-6">Description</th>
//                       <th className="py-4 px-6">Timestamp</th>
//                       <th className="py-4 px-6">Type</th>
//                       <th className="py-4 px-6 text-right">Amount</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-white/5 text-slate-350 font-medium">
//                     {transactions.map((tx) => (
//                       <tr key={tx.id} className="hover:bg-white/2 transition-colors">
//                         <td className="py-4.5 px-6 font-mono font-bold text-slate-400">{tx.id}</td>
//                         <td className="py-4.5 px-6 font-semibold text-white">{tx.desc}</td>
//                         <td className="py-4.5 px-6 text-slate-500">{tx.date}</td>
//                         <td className="py-4.5 px-6">
//                           <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
//                             tx.type === "credit"
//                               ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
//                               : "bg-rose-500/10 border-rose-500/20 text-rose-450"
//                           }`}>
//                             {tx.type === "credit" ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}
//                             {tx.type}
//                           </span>
//                         </td>
//                         <td className={`py-4.5 px-6 text-right font-bold text-sm font-mono ${
//                           tx.type === "credit" ? "text-emerald-400" : "text-slate-200"
//                         }`}>
//                           {tx.type === "credit" ? "+" : "-"} ₹{tx.amount.toLocaleString("en-IN")}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Wallet;


import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  IndianRupee,
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp,
  CreditCard,
  Clock,
  Plus,
  ShieldCheck,
  RefreshCw,
  Wallet as WalletIcon
} from "lucide-react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

function Wallet() {
  const [balance, setBalance] = useState(15000);
  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState(null); // ✅ FIX 1: user state added

  // Load user + wallet data
  useEffect(() => {
    // USER LOAD
    const storedUser = localStorage.getItem("logged_in_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // BALANCE LOAD
    const storedBalance = localStorage.getItem("event_wallet_balance");

    if (storedBalance && !isNaN(storedBalance)) {
      setBalance(Number(storedBalance));
    } else {
      localStorage.setItem("event_wallet_balance", "15000");
      setBalance(15000);
    }

    // TRANSACTIONS LOAD
    const storedTx = localStorage.getItem("event_wallet_transactions");

    if (storedTx) {
      try {
        setTransactions(JSON.parse(storedTx));
      } catch (err) {
        console.error("Transaction parse error", err);
        setTransactions([]);
      }
    } else {
      const initialTx = [
        {
          id: "TXN-" + Math.floor(100000 + Math.random() * 900000),
          type: "credit",
          amount: 15000,
          desc: "Veloura Signup Welcome Bonus",
          date: new Date().toLocaleString("en-IN")
        }
      ];

      localStorage.setItem(
        "event_wallet_transactions",
        JSON.stringify(initialTx)
      );

      setTransactions(initialTx);
    }
  }, []);

  const handleReload = (amount) => {
    const newBalance = balance + amount;
    setBalance(newBalance);
    localStorage.setItem("event_wallet_balance", String(newBalance));

    const newTx = {
      id: "TXN-" + Math.floor(100000 + Math.random() * 900000),
      type: "credit",
      amount: amount,
      desc: "Instant Wallet Deposit Reload",
      date: new Date().toLocaleString("en-IN")
    };

    const updatedTx = [newTx, ...transactions];

    setTransactions(updatedTx);
    localStorage.setItem(
      "event_wallet_transactions",
      JSON.stringify(updatedTx)
    );

    toast.success(
      `₹${amount.toLocaleString("en-IN")} deposited successfully! 💳`
    );
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 relative font-sans">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 space-y-10">

        {/* HEADER */}
        <div className="text-left border-b border-white/10 pb-6">
          <span className="text-amber-500 text-xs font-bold uppercase">
            VELOURA SECURE PAYMENTS
          </span>
          <h1 className="text-4xl font-black">My Digital Wallet</h1>
        </div>

        {/* BALANCE CARD */}
        <div className="bg-slate-900/40 p-6 rounded-3xl border border-white/10">

          <div className="flex justify-between">
            <div>
              <span className="text-xs text-slate-400">Wallet Balance</span>
              <h2 className="text-4xl font-bold mt-2">
                ₹{balance.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400">Card Holder</span>
              <p className="text-white font-bold">
                {user?.name || "Veloura Client"} {/* ✅ FIX 2 */}
              </p>
            </div>
          </div>
        </div>

        {/* RELOAD BUTTONS */}
        <div className="flex gap-4">
          <button
            onClick={() => handleReload(5000)}
            className="px-4 py-3 bg-white/10 rounded-xl"
          >
            + ₹5000
          </button>

          <button
            onClick={() => handleReload(10000)}
            className="px-4 py-3 bg-white/10 rounded-xl"
          >
            + ₹10000
          </button>
        </div>

        {/* TRANSACTIONS */}
        <div>
          <h2 className="text-xl font-bold mb-4">Transaction History</h2>

          {transactions.length === 0 ? (
            <p>No transactions</p>
          ) : (
            transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex justify-between p-3 border-b border-white/10"
              >
                <div>
                  <p className="font-semibold">{tx.desc}</p>
                  <p className="text-xs text-slate-400">{tx.date}</p>
                </div>

                <p
                  className={
                    tx.type === "credit"
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {tx.type === "credit" ? "+" : "-"} ₹{tx.amount}
                </p>
              </div>
            ))  
          )}
        </div>
      </div>
    </div>
  );
}

export default Wallet;