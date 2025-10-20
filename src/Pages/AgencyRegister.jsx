  import React from "react";
import { Link } from "react-router-dom";

export default function AgencyRegister() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="relative flex flex-col m-6 space-y-8 bg-white shadow-2xl rounded-2xl md:flex-row md:space-y-0 max-w-4xl w-full">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#0F50A1] to-[#1577B6] p-8 md:p-12 rounded-l-2xl flex flex-col justify-center">
          <div className="text-center mb-6">
            <img src="/src/assets/ekuitas-new.png" alt="Ekuitas Logo" className="w-30" />
            <h1 className="text-3xl font-bold text-white">Sistem Helpdesk Ekuitas</h1>
            <p className="text-blue-100 mt-2">Layanan dukungan terpadu untuk kebutuhan Anda</p>
          </div>
          <div className="mt-8 space-y-4">
            <div className="flex items-center text-white">
              <div className="bg-[#F6E603] text-[#021526] rounded-full p-2 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span>Kesempatan karir sebagai agen dukungan</span>
            </div>
            <div className="flex items-center text-white">
              <div className="bg-[#F6E603] text-[#021526] rounded-full p-2 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span>Memberikan solusi cepat kepada user</span>
            </div>
            <div className="flex items-center text-white">
              <div className="bg-[#F6E603] text-[#021526] rounded-full p-2 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span>Bergabunglah dengan tim profesional kami</span>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Pendaftaran Agensi</h2>
            <p className="text-gray-500 mt-2">Informasi Pendaftaran Khusus</p>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-yellow-800">Proses Pendaftaran Khusus</h3>
                <div className="mt-2 text-yellow-700">
                  <p className="text-sm">
                    Pendaftaran akun agensi tidak dapat dilakukan secara mandiri melalui formulir online.
                  </p>
                  <p className="text-sm mt-2">
                    Jika Anda berminat menjadi agen dukungan, silakan:
                  </p>
                  <ul className="mt-2 text-sm list-disc list-inside text-yellow-700">
                    <li>Menghubungi tim administrasi</li>
                    <li>Melengkapi persyaratan administratif</li>
                    <li>Menyelesaikan proses verifikasi dan pelatihan</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <Link to="/login-selection">
              <div className="w-full bg-[#0F50A1] text-white p-4 rounded-lg hover:bg-[#0d448c] transition duration-300 font-medium text-lg text-center">
                Kembali ke Pemilihan Role
              </div>
            </Link>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              Ingin membuat akun user biasa? 
              <Link to="/register" className="font-bold text-[#0F50A1] ml-1 hover:underline">
                Daftar di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}