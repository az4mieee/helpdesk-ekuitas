import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Validasi username
    if (!form.username.trim()) {
      newErrors.username = "Username wajib diisi";
    } else if (form.username.length < 3) {
      newErrors.username = "Username minimal 3 karakter";
    }

    // Validasi email
    if (!form.email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Format email tidak valid";
    }

    // Validasi password
    if (!form.password) {
      newErrors.password = "Kata sandi wajib diisi";
    } else if (form.password.length < 6) {
      newErrors.password = "Kata sandi minimal 6 karakter";
    }

    // Validasi konfirmasi password
    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Konfirmasi kata sandi wajib diisi";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Kata sandi tidak cocok";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Ambil data dari localStorage
    const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
    
    // Cek apakah email sudah digunakan
    const emailExists = helpdeskData.users.some(user => user.email === form.email);
    if (emailExists) {
      alert("Email sudah digunakan. Silakan gunakan email lain.");
      return;
    }

    // Cek apakah username sudah digunakan
    const usernameExists = helpdeskData.users.some(user => user.username === form.username);
    if (usernameExists) {
      alert("Username sudah digunakan. Silakan gunakan username lain.");
      return;
    }

    const newUser = { 
      id: Date.now(),
      username: form.username, // Gunakan username sebagai nama pengguna
      email: form.email, 
      password: form.password 
    };

    // Tambahkan pengguna baru ke daftar
    helpdeskData.users = [...helpdeskData.users, newUser];

    // Simpan kembali ke localStorage
    localStorage.setItem('helpdeskData', JSON.stringify(helpdeskData));
    
    alert("Registrasi berhasil! Silakan login dengan akun baru Anda.");
    navigate("/Login");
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
              <span>Bergabunglah dengan komunitas kami</span>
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
            <h2 className="text-3xl font-bold text-gray-800">Buat Akun Baru</h2>
            <p className="text-gray-500 mt-2">Silakan masukkan detail Anda untuk membuat akun</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Nama Pengguna</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="text"
                  className={`w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-[#0F50A1] focus:border-transparent ${
                    errors.username ? "border-red-500" : "border-gray-300"
                  }`}
                  name="username"
                  id="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="masukkan nama pengguna"
                  required
                />
              </div>
              {errors.username && <p className="mt-1 text-red-500 text-sm">{errors.username}</p>}
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <input
                  type="email"
                  className={`w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-[#0F50A1] focus:border-transparent ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  name="email"
                  id="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="masukkan email Anda"
                  required
                />
              </div>
              {errors.email && <p className="mt-1 text-red-500 text-sm">{errors.email}</p>}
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
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  className={`w-full pl-10 pr-10 p-3 border rounded-lg focus:ring-2 focus:ring-[#0F50A1] focus:border-transparent ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  }`}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="masukkan kata sandi"
                  required
                  minLength="6"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464M9.878 9.878l-.897-.897m-.897-.897l-.896-.896"></path>
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-red-500 text-sm">{errors.password}</p>}
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Konfirmasi Kata Sandi</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  id="confirmPassword"
                  className="w-full pl-10 pr-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F50A1] focus:border-transparent"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="konfirmasi kata sandi"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878l-.897-.897m-.897-.897l-.896-.896"></path>
                    </svg>
                  )}
                </button>
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-[#0F50A1] text-white p-3 rounded-lg hover:bg-[#0d448c] transition duration-300 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Buat Akun
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Sudah punya akun? 
              <Link to="/login" className="font-bold text-[#0F50A1] ml-1 hover:underline">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
