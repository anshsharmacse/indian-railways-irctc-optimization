"use client";

import { motion } from "framer-motion";
import { TrainFront, Mountain, TreePine, Building2 } from "lucide-react";

export function TrainAnimation() {
  return (
    <div className="relative h-24 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 overflow-hidden border-b border-slate-200">
      {/* Sky gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-100/50 to-transparent" />
      
      {/* Mountains in background */}
      <div className="absolute right-0 bottom-0 flex items-end">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 0.4 }}
            transition={{ delay: i * 0.1 }}
          >
            <Mountain 
              className="text-emerald-200" 
              style={{ 
                width: `${80 + i * 20}px`,
                height: `${60 + i * 15}px`
              }} 
            />
          </motion.div>
        ))}
      </div>

      {/* Trees */}
      <div className="absolute left-20 bottom-2">
        <TreePine className="w-8 h-10 text-emerald-600" />
      </div>
      <div className="absolute left-40 bottom-2">
        <TreePine className="w-6 h-8 text-emerald-500" />
      </div>
      <div className="absolute right-60 bottom-2">
        <TreePine className="w-7 h-9 text-emerald-600" />
      </div>

      {/* Buildings */}
      <div className="absolute left-10 bottom-2">
        <Building2 className="w-10 h-12 text-slate-300" />
      </div>
      <div className="absolute right-20 bottom-2">
        <Building2 className="w-8 h-10 text-slate-300" />
      </div>

      {/* Train */}
      <motion.div
        className="absolute bottom-2 flex items-center"
        animate={{
          x: ["-20%", "120%"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {/* Train engine */}
        <div className="relative">
          <div className="bg-gradient-to-r from-rose-500 to-rose-400 rounded-lg px-4 py-2 flex items-center gap-2 shadow-lg shadow-rose-500/20">
            <TrainFront className="w-6 h-6 text-white" />
            <span className="text-white font-bold text-sm">Rajdhani</span>
          </div>
          {/* Smoke animation */}
          <motion.div
            className="absolute -top-2 right-2 flex gap-1"
            animate={{
              y: [-2, -8],
              opacity: [0.6, 0],
              scale: [1, 1.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatDelay: 0.5,
            }}
          >
            <div className="w-2 h-2 rounded-full bg-slate-300" />
          </motion.div>
        </div>
        
        {/* Train cars */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-gradient-to-r from-slate-200 to-slate-100 rounded px-3 py-2 ml-1 flex items-center gap-1 shadow-sm border border-slate-300"
            style={{ width: "40px" }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="w-full h-1.5 bg-slate-300 rounded" />
          </motion.div>
        ))}
      </motion.div>

      {/* Rails */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200">
        <div className="absolute inset-0 flex justify-around items-center">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="w-1 h-full bg-slate-400" />
          ))}
        </div>
      </div>

      {/* Decorative text */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span className="text-slate-400 text-xs font-medium tracking-widest uppercase">
          Indian Railways • Catering Services
        </span>
      </motion.div>
    </div>
  );
}
