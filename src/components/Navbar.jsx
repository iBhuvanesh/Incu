import React from "react";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 , transition: { duration: 0.6 } }}
    >
      <nav className="w-full py-4 px-8 flex justify-between items-center bg-gray-800/70 backdrop-blur-md fixed top-0 z-50">
        <motion.div
          initial={{ opacity: 0, x: 400 }}
          animate={{ opacity: 1, x: 0 , transition: { duration: 0.8 } }}
          className="flex items-center gap-2">
          <div className="border-8 rounded-full border-blue-700 p-2"></div>
          <div className="text-2xl font-bold text-blue-400">VizCode.</div>
        </motion.div>
        
        <motion.div  
          initial={{ opacity: 0, x: -500 }}
          animate={{ opacity: 1, x: 0 , transition: { duration: 0.6 } }}
          whileHover={{ scale: 1.05, transition: { duration: 0 } }}
          className="flex flex-row gap-2 items-center px-5 py-2 rounded-full border-1 border-blue-300 hover:text-blue-400 hover:border-blue-600 hover:shadow-blue-700 hover:shadow-md">
          <div className="rounded-full border-2 border-blue-600 px-2">R</div>
          <h1 className="">Ram</h1>
        </motion.div >
      </nav>
    </motion.div>
  );
}

export default Navbar;
