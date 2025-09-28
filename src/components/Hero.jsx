import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center text-center mt-24 px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-blue-400">
        Reimagine Code. Visualize Logic. Learn Faster.
      </h1>
      <p className="mt-4 text-yellow-600 max-w-xl">
        An interactive platform that transforms code into dynamic visual flows while gamifying learning.
      </p>
    </motion.div>
  );
}

export default Hero;
