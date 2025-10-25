import React from "react";
import { motion } from "framer-motion";

export default function AnimatedBox() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      whileTap={{ scale: 0.9 }}
      className="w-32 h-32 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600"
    />
  );
}
