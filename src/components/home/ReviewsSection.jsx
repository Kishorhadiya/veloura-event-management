import React, { useState } from "react";
import { userReviews } from "../../data/eventsData";
import { Star, Plus, X } from "lucide-react";
import { toast } from "react-toastify";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(userReviews);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      toast.warning("Please fill in your name and review message.");
      return;
    }

    const newRev = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      date: new Date().toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" }),
      rating: Number(rating),
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      comment: comment.trim()
    };

    setReviews([newRev, ...reviews]);
    toast.success("Thank you for submitting your review!");
    setName("");
    setComment("");
    setShowModal(false);
  };

  return (
    <section className="py-16 px-4 sm:px-6 relative bg-[#fcfbfe]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Reviews About Us
          </h2>
          <p className="text-sm text-slate-500 font-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              {/* Reviewer Header */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-purple-100 shrink-0"
                />
                <div>
                  {/* Star Rating */}
                  <div className="flex items-center gap-0.5 text-amber-400 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
                      />
                    ))}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{rev.name}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold">{rev.date}</p>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-xs text-slate-600 leading-relaxed">
                {rev.comment}
              </p>
            </div>
          ))}

          {/* "+ Add Yours" Interactive Card */}
          <div
            onClick={() => setShowModal(true)}
            className="bg-white rounded-3xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.05)] border-2 border-dashed border-purple-200 hover:border-purple-500 flex flex-col items-center justify-center text-center cursor-pointer group min-h-[160px] transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-purple-50 group-hover:bg-purple-100 text-purple-700 flex items-center justify-center mb-3 transition-colors">
              <Plus size={24} />
            </div>
            <span className="text-sm font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors">
              Add Yours
            </span>
          </div>

        </div>

        {/* See All Button */}
        <div className="text-center">
          <button
            onClick={() => toast.info("Showing all approved university attendee reviews.")}
            className="btn-purple-outline"
          >
            See All
          </button>
        </div>

      </div>

      {/* Review Submission Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-purple-100 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 p-1"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-bold text-slate-900 mb-1">Leave a Review</h3>
            <p className="text-xs text-slate-500 mb-4">Share your university event experience with the community.</p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kasun Perera"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-purple-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star
                        size={22}
                        className={star <= rating ? "fill-amber-400 text-amber-400" : "text-slate-300"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Review</label>
                <textarea
                  rows="4"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about the concert, conference or celebration..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-purple-600 resize-none"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-pink text-xs py-2 px-6"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
