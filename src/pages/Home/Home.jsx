import React from "react";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";
import Card from "../../components/Card";
import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";
import { LuBookOpen } from "react-icons/lu";
import "./Home.css"
function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">

      <Navbar />
      <Hero />
      
      {/* Cards Section */}
      <div className="flex justify-center mt-30 gap-8 px-4 flex-wrap">
        <motion.div 
          initial={{ opacity: 0, y: 500 }}
          animate={{ opacity: 1, y: 0 , transition: { duration: 0.6 } }}
          whileHover={{ scale: 1.05, transition: { duration: 0 } }}
          className="card-container bg-gray-800 p-6 rounded-xl shadow-lg cursor-pointer w-80"
        >
          <FaCode className="text-yellow-600 w-10 h-10" />
          <Card
            title="Interactive Code Visualizer"
            description="Experiment with code and watch it transform into animated logic flows."
            link="/visualizer"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 500 }}
          animate={{ opacity: 1, y: 0 , transition: { duration: 0.6 } }}
          whileHover={{ scale: 1.05, transition: { duration: 0 } }}
          className="bg-gray-800 p-6 rounded-xl shadow-lg cursor-pointer w-80"
        >
          <LuBookOpen className="text-yellow-600 w-10 h-10" />
          <Card
          title="Learning Hub"
          description="Explore tutorials, resources, and guides to master coding concepts."
          link="/learn"
        />
        </motion.div>
        
        
      </div>
      
      <Footer />
    </div>
  );
}

export default Home;
