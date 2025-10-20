import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ 
    username: "", 
    password: "", 
    role: "user",
    rememberMe: false 
  });
  const navigate = useNavigate();

  // Muat data yang tersimpan saat komponen dimuat
  useEffect(() => {
    const savedLoginData = JSON.parse(localStorage.getItem('savedLoginData'));
    if (savedLoginData) {
      setForm(prevForm => ({
        ...prevForm,
        username: savedLoginData.username || "",
        role: savedLoginData.role || "user",
        rememberMe: false // Mulai dengan tidak dicentang untuk keamanan
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ 
      ...form, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi input tidak boleh kosong
    if (!form.username || !form.password) {
      alert("Email/Username dan Kata Sandi tidak boleh kosong!");
      return;
    }

    if (form.role === "user") {
      // Login sebagai user
      const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
      const user = helpdeskData.users.find(
        (user) => user.email === form.username && user.password === form.password
      );

      if (user) {
        // Simpan data login jika "Ingat Saya" dicentang
        if (form.rememberMe) {
          localStorage.setItem('savedLoginData', JSON.stringify({
            username: form.username,
            role: form.role
          }));
        } else {
          // Hapus data login yang tersimpan jika tidak dicentang
          localStorage.removeItem('savedLoginData');
        }
        
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        alert("Login berhasil sebagai User!");
        navigate("/dashboard");
      } else {
        alert("Email atau password salah!");
      }
    } else if (form.role === "agency") {
      // Login sebagai agensi - menggunakan credential default
      const defaultAgency = {
        username: 'agency',
        password: 'agency123'
      };
      
      if (form.username === defaultAgency.username && form.password === defaultAgency.password) {
        // Simpan data login jika "Ingat Saya" dicentang
        if (form.rememberMe) {
          localStorage.setItem('savedLoginData', JSON.stringify({
            username: form.username,
            role: form.role
          }));
        } else {
          // Hapus data login yang tersimpan jika tidak dicentang
          localStorage.removeItem('savedLoginData');
        }
        
        // Buat objek agensi lengkap dengan ID unik untuk memastikan sistem bekerja dengan baik
        // Gunakan ID numerik yang unik untuk menghindari masalah dengan fungsi-fungsi lain
        const agencyUser = {
          ...defaultAgency,
          id: 999999, // ID numerik unik untuk agensi
          isAgency: true,
          role: 'agency'
        };
        
        localStorage.setItem("loggedInUser", JSON.stringify(agencyUser));
        alert("Login berhasil sebagai Agensi!");
        navigate("/dashboard");
      } else {
        alert("Username atau password agensi salah!");
      }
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
              <span>Masuk untuk mengakses akun Anda</span>
            </div>
            <div className="flex items-center text-white">
              <div className="bg-[#F6E603] text-[#021526] rounded-full p-2 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span>Dapatkan akses ke layanan dukungan 24/7</span>
            </div>
            <div className="flex items-center text-white">
              <div className="bg-[#F6E603] text-[#021526] rounded-full p-2 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span>Lacak status tiket secara real-time</span>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Masuk ke Akun Anda</h2>
            <p className="text-gray-500 mt-2">Silakan masukkan detail Anda untuk melanjutkan</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Peran</label>
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className={`p-4 border-2 rounded-lg cursor-pointer flex items-center justify-center ${
                    form.role === "user" ? "border-[#0F50A1] bg-blue-50" : "border-gray-300"
                  }`}
                  onClick={() => setForm({...form, role: "user"})}
                >
                  <div className="flex items-center">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    <span>User</span>
                  </div>
                </div>
                
                <div 
                  className={`p-4 border-2 rounded-lg cursor-pointer flex items-center justify-center ${
                    form.role === "agency" ? "border-[#0F50A1] bg-blue-50" : "border-gray-300"
                  }`}
                  onClick={() => setForm({...form, role: "agency"})}
                >
                  <div className="flex items-center">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                    </svg>
                    <span>Agensi</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                {form.role === "user" ? "Email" : "Username"}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    {form.role === "user" ? (
                      <>
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </>
                    ) : (
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    )}
                  </svg>
                </div>
                <input
                  type={form.role === "user" ? "email" : "text"}
                  className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F50A1] focus:border-transparent"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder={form.role === "user" ? "masukkan email Anda" : "masukkan username Anda"}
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
              Masuk sebagai {form.role === "user" ? "User" : "Agensi"}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Belum punya akun? 
              <Link to="/register" className="font-bold text-[#0F50A1] ml-1 hover:underline">
                Buat Akun
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}