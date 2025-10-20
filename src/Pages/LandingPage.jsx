import React, { useState } from "react";
import Navbar from "@/Components/ui/Navbar";
import Hero from "@/Components/ui/Hero";
import KnowledgeBase from "@/Components/ui/KnowledgeBase";
import Services from "@/Components/ui/Services";
import About from "@/Components/ui/About";

export default function LandingPage() {
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showKnowledgeBaseModal, setShowKnowledgeBaseModal] = useState(false);
  const [showServicesModal, setShowServicesModal] = useState(false);

  return (
    <>
      <Navbar />
      <Hero 
        setShowAboutModal={setShowAboutModal}
        setShowFaqModal={setShowFaqModal}
        setShowContactModal={setShowContactModal}
        setShowKnowledgeBaseModal={setShowKnowledgeBaseModal}
        setShowServicesModal={setShowServicesModal}
      />

      {showAboutModal && (
        <Modal onClose={() => setShowAboutModal(false)} title="Tentang Universitas Ekuitas">
          <About />
        </Modal>
      )}

      {showFaqModal && (
        <Modal onClose={() => setShowFaqModal(false)} title="FAQ Helpdesk">
          <FAQ />
        </Modal>
      )}

      {showContactModal && (
        <Modal onClose={() => setShowContactModal(false)} title="Kontak Kami">
          <Contact />
        </Modal>
      )}

      {showKnowledgeBaseModal && (
        <Modal onClose={() => setShowKnowledgeBaseModal(false)} title="Basis Pengetahuan">
          <KnowledgeBase />
        </Modal>
      )}

      {showServicesModal && (
        <Modal onClose={() => setShowServicesModal(false)} title="Layanan Kami">
          <Services />
        </Modal>
      )}
    </>
  );
}

// Simple Modal Component (to be defined or imported)
const Modal = ({ children, onClose, title }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-2xl relative">
        <h2 className="text-2xl font-bold mb-4 text-[#]">{title}</h2>
        {children}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

// Simple FAQ Component 
const FAQ = () => {
  const faqs = [
    {
      question: "Apa itu Helpdesk System?",
      answer: "Helpdesk System adalah platform yang menyediakan bantuan teknis dan informasi untuk pengguna kampus."
    },
    {
      question: "Bagaimana cara menghubungi support?",
      answer: "Anda dapat menghubungi support melalui halaman kontak atau membuat tiket support baru."
    },
    {
      question: "Apa saja layanan yang tersedia?",
      answer: "Kami menyediakan layanan IT Support, HR, Akademik, Keuangan, dan lainnya."
    }
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border-b pb-4">
          <h3 className="font-semibold text-[#0F50A1]">{faq.question}</h3>
          <p className="text-gray-600 mt-1">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
};

// Simple Contact Component
const Contact = () => {
  return (
    <div>
      <p className="text-gray-600 mb-4">
        Silakan hubungi kami melalui informasi kontak berikut:
      </p>
      <div className="space-y-2">
        <p><strong>Email:</strong> support@ekuitas.ac.id</p>
        <p><strong>Telepon:</strong> (022) 12345678</p>
        <p><strong>Alamat:</strong> Jl. Pendidikan No.1, Bandung, Jawa Barat</p>
      </div>
    </div>
  );
};
