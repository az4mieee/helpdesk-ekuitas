import { motion } from "framer-motion";
import CsImage from "../../assets/Cs.png";


export default function Hero({ setShowKnowledgeBaseModal, setShowServicesModal }) {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center text-gray-800 bg-white px-4 overflow-hidden"
    >
      <div className="relative z-10 container mx-auto flex flex-col md:flex-row items-center justify-between h-full">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-left max-w-xl md:max-w-2xl mb-10 md:mb-0"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
            Selamat Datang di <span className="text-[#F6E603]">Helpdesk</span> Ekuitas
          </h1>

          <p className="text-xl md:text-2xl mb-8 font-light leading-relaxed">
           tempat untuk melaporkan masalah, mengajukan permintaan, dan memantau status tiket dengan mudah. Layanan tersedia setiap hari, dan tim kami siap membantu di jam kerja pukul 08:00 sampai 17:00 WIB.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mb-8 flex items-center gap-4"
          >
          </motion.div>
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              onClick={() => setShowKnowledgeBaseModal(true)}
              className="px-8 py-4 bg-transparent border-2 border-[#0F50A1] text-[#0F50A1] font-semibold rounded-lg hover:bg-[#0F50A1] hover:text-white transition transform hover:-translate-y-1 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.205 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.523 5.795 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.795 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.523 18.205 18 16.5 18s-3.332.477-4.5 1.253"></path></svg>
              Basis Pengetahuan
            </button>
            <button
              onClick={() => setShowServicesModal(true)}
              className="px-8 py-4 bg-transparent border-2 border-[#0F50A1] text-[#0F50A1] font-semibold rounded-lg hover:bg-[#0F50A1] hover:text-white transition transform hover:-translate-y-1 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.564 23.564 0 0112 15c-3.183 0-6.22-1.04-8.755-2.745M9 10a3 3 0 11-6 0 3 3 0 016 0zm12 0a3 3 0 11-6 0 3 3 0 016 0zm-9 10a3 3 0 11-6 0 3 3 0 016 0zm-9-10a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              Layanan
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden md:flex justify-center items-center w-full md:w-1/2 h-full p-8"
        >
          <img src={CsImage} alt="Customer Service" />
        </motion.div>
        
      </div>
    </section>
  );
}
