"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase-client";
import { getNowJakarta } from "@/lib/utility/time";

interface Props {
  visitorFingerprint?: string;
}

const personalityTraits = [
  "Anda adalah tipe pemikir kreatif dengan imajinasi yang luar biasa",
  "Anda memiliki karakter yang analitis dan detail-oriented",
  "Kepribadian Anda menunjukkan sifat leader yang optimis",
  "Anda adalah tipe orang yang empati dan peduli dengan orang lain",
  "Anda memiliki karakter yang independen dan percaya diri",
  "Anda adalah tipe orang yang adaptif dan fleksibel",
  "Kepribadian Anda menunjukkan passion yang tinggi dalam berbisnis",
  "Anda memiliki sifat perfeksionis dengan standar tinggi",
];

export default function MessageForm({ visitorFingerprint }: Props) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [personalityResult, setPersonalityResult] = useState("");
  const [visitCount, setVisitCount] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);

    try {
      // Save message to database
      const { error: messageError } = await supabase.from("messages").insert([
        {
          message: message.trim(),
          visitor_id: visitorFingerprint,
          created_at: getNowJakarta(),
        },
      ]);

      if (messageError) throw messageError;

      // Get visitor visit count
      if (visitorFingerprint) {
        const { data: visitor, error: visitorError } = await supabase
          .from("visitors")
          .select("visit_count")
          .eq("fingerprint", visitorFingerprint)
          .single();

        if (!visitorError && visitor) {
          setVisitCount(visitor.visit_count || 1);
        }
      }

      // Random personality result
      const randomPersonality =
        personalityTraits[Math.floor(Math.random() * personalityTraits.length)];
      setPersonalityResult(randomPersonality);

      // Show popup
      setShowPopup(true);
      setMessage("");

      // Auto-hide popup after 5 seconds
      setTimeout(() => setShowPopup(false), 5000);
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Gagal mengirim pesan. Coba lagi!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      id="contact"
      className="text-center max-w-2xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        Kirim Pesan
      </h2>

      {/* Glassmorphism Form Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="relative backdrop-blur-md bg-white/5 border border-purple-500/30 rounded-2xl p-8 shadow-2xl"
      >
        {/* Gradient Background Blur */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 rounded-2xl pointer-events-none"></div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
          {/* Textarea */}
          <div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tulis pesanmu di sini..."
              className="w-full h-32 bg-black/50 border border-purple-500/50 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/30 transition-all duration-300 resize-none"
              disabled={loading}
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading || !message.trim()}
            className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
              loading || !message.trim()
                ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700"
            }`}
          >
            {loading ? "Mengirim..." : "Send"}
          </motion.button>

          {/* Info Text */}
          <p className="text-sm text-gray-400 mt-4">
            Kami akan menebak kepribadian Anda berdasarkan pesan ini! 🔮
          </p>
        </form>
      </motion.div>

      {/* Personality Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto"
              onClick={() => setShowPopup(false)}
            />

            {/* Popup Card */}
            <motion.div
              className="relative backdrop-blur-xl bg-gradient-to-br from-purple-900/60 to-blue-900/60 border border-purple-400/50 rounded-3xl p-8 max-w-md shadow-2xl pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-3xl blur pointer-events-none"></div>

              {/* Content */}
              <div className="relative z-10 text-center space-y-6">
                {/* Icon */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="text-5xl mx-auto"
                >
                  🔮
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white">
                  Personality Prediction!
                </h3>

                {/* Personality Result */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg text-gray-200 leading-relaxed"
                >
                  {personalityResult}
                </motion.p>

                {/* Visit Count */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-4 border-t border-purple-400/30"
                >
                  <p className="text-sm text-gray-300">Kunjungan Anda:</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    #{visitCount}
                  </p>
                </motion.div>

                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowPopup(false)}
                  className="w-full py-2 mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
