import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Heart, Sparkles } from 'lucide-react';
import finalInvitation from '../assets/final-invitation.png';

interface InvitationCardProps {
  guestName: string;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ guestName }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* Animated Greeting Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <span className="inline-block bg-[#facc15] text-black font-bold font-comic text-sm px-4 py-1.5 rounded-full border-2 border-black comic-shadow-sm mb-3">
          SPECIAL INVITATION 💌
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2">
          Hi, <span className="text-[#facc15] underline decoration-wavy decoration-[#3b82f6]">{guestName}</span>!
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 font-medium">
          You're already invited to Zaki's Graduation Day 🎓
        </p>
      </motion.div>

      {/* Main Grid Layout for Poster and Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">

        {/* Left Side: The Poster Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-4 rounded-3xl border-4 border-black comic-shadow hover:translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_#000] transition-all duration-300 flex flex-col justify-between"
        >
          <div className="relative group overflow-hidden rounded-2xl border-4 border-black bg-slate-100 flex-grow flex items-center justify-center">
            {/* Poster Image */}
            <img
              src={finalInvitation}
              alt="Graduation Poster"
              className="w-full h-auto max-h-[500px] object-contain transition-transform duration-500 group-hover:scale-105"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
          <div className="mt-3 text-center text-slate-600 font-comic text-xs font-semibold">
            ✨ Hover over the poster to zoom in ✨
          </div>
        </motion.div>

        {/* Right Side: Event details card & thank you message */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col justify-between gap-6"
        >
          {/* Event Details Comic Box */}
          <div className="bg-[#fef08a] text-black p-6 rounded-3xl border-4 border-black comic-shadow-lg flex flex-col gap-5">
            <h2 className="text-2xl font-bold font-comic flex items-center gap-2 border-b-4 border-black pb-2">
              <Sparkles className="w-6 h-6 text-yellow-600 animate-spin" />
              Rincian Acara
            </h2>

            <div className="space-y-4">
              {/* Date */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white border-2 border-black rounded-xl comic-shadow-sm flex-shrink-0">
                  <Calendar className="w-6 h-6 text-[#ef4444]" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-bold uppercase">Hari / Tanggal</p>
                  <p className="font-bold text-slate-950">Minggu, 12 Juli 2026</p>
                </div>
              </div>

              {/* Time */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white border-2 border-black rounded-xl comic-shadow-sm flex-shrink-0">
                  <Clock className="w-6 h-6 text-[#3b82f6]" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-bold uppercase">Waktu</p>
                  <p className="font-bold text-slate-950">15.00 WIB</p>
                </div>
              </div>

              {/* Venue */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white border-2 border-black rounded-xl comic-shadow-sm flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#22c55e]" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 font-bold uppercase">Tempat</p>
                  <p className="font-bold text-slate-950">FTI Universitas Andalas</p>
                </div>
              </div>
            </div>

            {/* Google Maps Button (or CTA) */}
            <a
              href="https://www.google.com/maps/place/Fakultas+Teknologi+InformasiUniversitas+Andalas/@-0.9276066,100.4410719,14z/data=!4m6!3m5!1s0x2fd4b7963e1ea631:0x452d09b61f76d6ec!8m2!3d-0.9153508!4d100.4610533!16s%2Fg%2F125n3w9p3?entry=ttu&g_ep=EgoyMDI2MDcwNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-center bg-black text-white hover:bg-slate-800 transition-colors py-3 px-4 rounded-xl font-bold border-2 border-black hover:translate-y-[-2px] active:translate-y-[0px] duration-150"
            >
              Buka Petunjuk Lokasi 🗺️
            </a>
          </div>

          {/* Thank You Note */}
          <div className="bg-[#a7f3d0] text-black p-6 rounded-3xl border-4 border-black comic-shadow flex flex-col justify-between flex-grow">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                <span className="font-comic font-bold text-sm text-slate-800">Pesan dari Wisudawan</span>
              </div>
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-medium font-comic">
                "Terima kasih sudah menjadi bagian dari perjalanan saya. Dari tugas yang tidak selesai, deadline yang mengejar, hingga skripsi yang akhirnya selesai. Sekarang saatnya merayakan garis finish ini bersama."
              </p>
            </div>

            <div className="mt-6 border-t-2 border-slate-700/20 pt-4 flex justify-between items-center">
              <div>
                <p className="text-[10px] uppercase text-slate-600 font-bold">With Warm Regards,</p>
                <p className="font-bold font-comic text-base text-slate-900">Zaki & Keluarga</p>
              </div>
              <span className="text-2xl font-bold font-comic select-none animate-pulse">See you there! 👋</span>
            </div>
          </div>

        </motion.div>

      </div>
    </div>
  );
};
