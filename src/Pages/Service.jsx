import React from "react";
import { MessageSquare, Bot, Settings } from "lucide-react";
import { motion } from "framer-motion";

export default function Service() {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  // Icon animation linked to card hover
  const iconHover = {
    scale: 1.3,
    rotate: 15,
    transition: { duration: 0.4, ease: "easeOut" },
  };

  return (
    <section className="bg-[#0b0b0d] text-white py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-extrabold mb-16"
        >
          Transform Your Business <br /> with AI Solutions
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(139,92,246,0.4)" }}
            className="p-8 rounded-2xl bg-gradient-to-b from-[#1a1a1d] to-[#111113] border border-gray-800 shadow-xl cursor-pointer transition-all"
          >
            <motion.div
              animate={false}
              whileHover={iconHover} // now reacts when card is hovered
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 mb-4"
            >
              <MessageSquare size={28} />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3">Chatbots & Virtual Assistants</h3>
            <p className="text-gray-400 leading-relaxed">
              Develop intelligent conversational AI tools to streamline customer support, 
              improve engagement, and automate repetitive tasks reducing operational costs 
              while enhancing user experience.
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(252,211,77,0.4)" }}
            className="p-8 rounded-2xl bg-gradient-to-b from-[#1a1a1d] to-[#111113] border border-gray-800 shadow-xl cursor-pointer transition-all"
          >
            <motion.div
              animate={false}
              whileHover={iconHover}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-yellow-500/20 text-yellow-300 mb-4"
            >
              <Bot size={28} />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3">Artificial Intelligence Employees</h3>
            <p className="text-gray-400 leading-relaxed">
              Build AI-powered systems that function like virtual employees automating routine 
              tasks such as data entry, scheduling, and admin processes so your human staff can 
              focus on high-value work.
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(34,197,94,0.4)" }}
            className="p-8 rounded-2xl bg-gradient-to-b from-[#1a1a1d] to-[#111113] border border-gray-800 shadow-xl cursor-pointer transition-all"
          >
            <motion.div
              animate={false}
              whileHover={iconHover}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-500/20 text-green-300 mb-4"
            >
              <Settings size={28} />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3">Custom AI Solutions</h3>
            <p className="text-gray-400 leading-relaxed">
              Get tailor-made AI automation strategies designed to solve specific business challenges, 
              optimize workflows, and enhance operational efficiency through systems you already use.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
