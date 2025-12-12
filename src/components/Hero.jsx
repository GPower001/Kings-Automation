import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0d] text-white pt-32 pb-40 px-4 hero">

      {/* Animated background glow */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-purple-700/20 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2"
      />

      {/* Orbital circular patterns */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-gray-700/20 scale-150"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-gray-700/10 scale-125"
        />
        <div className="absolute inset-0 rounded-full border border-gray-700/5 scale-100" />
      </motion.div>

      {/* Floating colored dots */}
      <motion.span
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-24 left-16 w-3 h-3 bg-purple-400 rounded-full"
      />
      <motion.span
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-48 right-20 w-3 h-3 bg-pink-400 rounded-full"
      />
      <motion.span
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-24 left-32 w-3 h-3 bg-blue-400 rounded-full"
      />
      <motion.span
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity }}
        className="absolute bottom-48 right-40 w-3 h-3 bg-yellow-300 rounded-full"
      />

      {/* Content wrapper */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
        className="relative flex flex-col items-center text-center"
      >

        {/* HEADLINE - split into parts */}
        <motion.h1 className="text-5xl md:text-7xl font-extrabold leading-tight max-w-5xl">
          <motion.span
            variants={{ hidden: { opacity: 0, x: -100 }, visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } } }}
            className="block"
          >
            Simplify Your Workflow
          </motion.span>

          <motion.span
            variants={{ hidden: { opacity: 0, x: 100 }, visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } } }}
            className="block"
          >
            with
          </motion.span>

          <motion.span
            variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } } }}
            className="relative inline-block"
          >
            AI Automation
            <motion.svg
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute -bottom-3 left-0 w-full"
              viewBox="0 0 300 20"
            >
              <motion.path
                d="M5 15 Q 150 5, 295 15"
                stroke="url(#gradient)"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FCD34D" />
                  <stop offset="50%" stopColor="#F472B6" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
            </motion.svg>
          </motion.span>
        </motion.h1>

        {/* SUBTEXT */}
        <motion.p
          variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } } }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mt-6 mb-10"
        >
          Affordable AI solutions to help businesses automate tasks, cut costs,
          earn more and focus on what matters.
        </motion.p>

        {/* BUTTON - from bottom */}
        <motion.button
          variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } } }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="btn btn-wide bg-white text-gray-900 hover:bg-gray-200 border-none rounded-full font-semibold shadow-md"
        >
          GET STARTED
        </motion.button>

      </motion.div>
    </section>
  );
}
