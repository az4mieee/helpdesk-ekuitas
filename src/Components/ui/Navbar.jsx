import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0F50A1] z-50 shadow-md">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        
        <div className="flex items-center gap-2">
          <img
            src="/src/assets/ekuitas-new.png"
            alt="Logo Ekuitas"
            className="h-10 w-10 mt-0 shadow-lg rounded-full"
          />
          <span className="text-white font-bold text-lg"></span>
        </div>

       
        <div className="hidden md:block">
          <Link
            to="/login"
            className="bg-[#F6E603] text-[#021526] font-bold px-4 py-2 rounded-lg hover:bg-[#F6E603]/80 transition shadow"
          >
            Login
          </Link>
        </div>

      
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/80 shadow-md px-4 py-3 space-y-2"
        >
          <li>
            <Link
              to="/login"
              className="block py-2 bg-[#F6E603] text-[#0F50A1] rounded-lg text-center hover:bg-[#F6E603]/80 transition shadow"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </li>
        </motion.ul>
      )}
    </nav>
  );
}
