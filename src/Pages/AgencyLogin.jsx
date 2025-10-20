import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import agencyData from '../../agency.json'; // Import agency data

export default function AgencyLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const agencyUser = agencyData.find(
      (agency) => agency.username === form.username && agency.password === form.password
    );

    if (agencyUser) {
      localStorage.setItem("loggedInUser", JSON.stringify({ ...agencyUser, isAgency: true }));
      alert("Login berhasil sebagai Agensi!");
      navigate("/dashboard");
    } else {
      alert("Username atau password salah!");
    }
  };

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
              <span>Akses penuh ke tiket user</span>
            </div>
            <div className="flex items-center text-white">
              <div className="bg-[#F6E603] text-[#021526] rounded-full p-2 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span>Manajemen tiket yang efisien</span>
            </div>
            <div className="flex items-center text-white">
              <div className="bg-[#F6E603] text-[#021526] rounded-full p-2 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span>Komunikasi langsung dengan user</span>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Login Agensi</h2>
            <p className="text-gray-500 mt-2">Silakan masukkan kredensial Anda</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="text"
                  className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F50A1] focus:border-transparent"
                  name="username"
                  id="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="masukkan username Anda"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Kata Sandi</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="password"
                  name="password"
                  id="password"
                  className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F50A1] focus:border-transparent"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="masukkan kata sandi Anda"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  name="remember" 
                  id="remember" 
                  className="h-4 w-4 text-[#0F50A1] focus:ring-[#0F50A1] border-gray-300 rounded"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                  Ingat saya
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-[#0F50A1] hover:text-[#0d448c]">
                  Lupa Kata Sandi?
                </a>
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-[#0F50A1] text-white p-3 rounded-lg hover:bg-[#0d448c] transition duration-300 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Masuk ke Akun Agensi
            </button>
          </form>
          
          <div className="mt-6 text-center text-gray-600">
            <p className="mb-2">Catatan Penting</p>
            <div className="text-sm bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              Pendaftaran akun agensi hanya dapat dilakukan melalui proses administrasi khusus. 
              Jika Anda berminat menjadi agensi, silakan hubungi administrator sistem.
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Kembali ke 
              <Link to="/login-selection" className="font-bold text-[#0F50A1] ml-1 hover:underline">
                Pemilihan Role
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}