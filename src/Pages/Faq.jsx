import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavDashboard from "../Components/ui/NavDashboard";

export default function Faq() {
  const [search, setSearch] = useState("");
  const [openArticle, setOpenArticle] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const navigate = useNavigate();


  const articles = [
    // Kategori IT Support
    {
      id: 1,
      title: "Cara Reset Password",
      content:
        "Untuk reset password, silakan masuk ke halaman login, klik 'Lupa Password', lalu ikuti instruksi yang dikirim ke email Anda.",
      category: "IT"
    },
    {
      id: 2,
      title: "Akses WiFi Kampus",
      content:
        "Gunakan akun SSO untuk login ke jaringan WiFi kampus. SSID: EKUITAS-WIFI. Hubungi IT Support jika ada kendala.",
      category: "IT"
    },
    {
      id: 4,
      title: "Pengajuan Akun Baru",
      content:
        "Isi form pendaftaran di portal IT Support dengan melampirkan kartu identitas mahasiswa. Akun baru akan dibuat dalam 1x24 jam.",
      category: "IT"
    },
    {
      id: 5,
      title: "Cara Membuat Tiket Support Baru",
      content:
        "Klik tombol 'Buat Tiket Baru' di dashboard, isi judul dan deskripsi masalah dengan jelas, pilih kategori yang sesuai, lalu kirim. Tim support akan menanggapi secepat mungkin.",
      category: "IT"
    },
    {
      id: 8,
      title: "Cara Akses E-Learning",
      content:
        "Gunakan akun SSO Anda untuk login ke sistem e-learning di elearning.ekuitas.ac.id. Jika mengalami kendala, pastikan koneksi internet stabil dan coba clear cache browser.",
      category: "IT"
    },
    {
      id: 11,
      title: "Cara Mengakses Portal Akademik",
      content:
        "Login ke portal.ekuitas.ac.id menggunakan akun SSO Anda. Jika mengalami kendala login, coba clear cache browser atau hubungi IT Support.",
      category: "IT"
    },
    
    // Kategori HR
    {
      id: 12,
      title: "Cara Mengajuan Cuti",
      content:
        "Login ke portal HR, pilih menu pengajuan cuti, isi formulir dengan lengkap dan lampirkan dokumen pendukung. Proses verifikasi maksimal 3 hari kerja.",
      category: "HR"
    },
    {
      id: 13,
      title: "Jam Kerja dan Kehadiran",
      content:
        "Jam kerja karyawan Senin-Jumat 08:00-17:00 dengan istirahat 12:00-13:00. Kehadiran direkam melalui sistem absensi digital.",
      category: "HR"
    },
    {
      id: 14,
      title: "Kebijakan Cuti dan Izin",
      content:
        "Cuti tahunan maksimal 12 hari per tahun, cuti sakit perlu surat keterangan dokter, dan cuti bersalin 3 bulan dengan skema sesuai peraturan perusahaan.",
      category: "HR"
    },
    
    // Kategori Keuangan
    {
      id: 10,
      title: "Cara Mencetak Bukti Pembayaran UKT",
      content:
        "Login ke portal keuangan mahasiswa, pilih menu 'Pembayaran', klik 'Riwayat Pembayaran', lalu pilih dan cetak bukti pembayaran UKT yang diinginkan.",
      category: "Keuangan"
    },
    {
      id: 15,
      title: "Jadwal Pembayaran UKT",
      content:
        "Pembayaran UKT semester ganjil: Juni-Agustus, semester genap: November-Januari. Denda diberlakukan setelah batas akhir pembayaran.",
      category: "Keuangan"
    },
    {
      id: 16,
      title: "Beasiswa dan Potongan Biaya",
      content:
        "Pengajuan beasiswa dilakukan melalui portal keuangan setiap awal semester. Persyaratan dan jadwal terbaru dapat dilihat di website kampus.",
      category: "Keuangan"
    },
    
    // Kategori Akademik
    {
      id: 3,
      title: "Panduan KRS Online",
      content:
        "Login ke portal akademik, pilih menu KRS, kemudian pilih mata kuliah sesuai semester. Pastikan sudah konsultasi dengan dosen wali.",
      category: "Akademik"
    },
    {
      id: 7,
      title: "Prosedur Pengajuan Cuti Akademik",
      content:
        "Login ke portal akademik, pilih menu 'Pengajuan Cuti', isi formulir dengan alasan cuti dan lampirkan dokumen pendukung, lalu submit. Proses verifikasi maksimal 3 hari kerja.",
      category: "Akademik"
    },
    {
      id: 9,
      title: "Panduan Pengisian Kuesioner Evaluasi Dosen",
      content:
        "Kuesioner akan aktif menjelang akhir semester. Login ke portal akademik, pilih menu evaluasi dosen, lalu isi untuk setiap mata kuliah yang diambil.",
      category: "Akademik"
    },
    {
      id: 17,
      title: "Kalender Akademik",
      content:
        "Kalender akademik dapat diakses di portal akademik. Berisi jadwal penting seperti pengisian KRS, ujian, libur akademik, dan wisuda.",
      category: "Akademik"
    },
    {
      id: 18,
      title: "Tata Tertib Akademik",
      content:
        "Mahasiswa dilarang menyontek, mencontek, atau membantu orang lain menyontek selama ujian. Pelanggaran akan dikenai sanksi akademik.",
      category: "Akademik"
    },
    
    // Kategori Fasilitas & Sarana Kampus
    {
      id: 19,
      title: "Prosedur Pengajuan Perbaikan Fasilitas",
      content:
        "Ajukan tiket dengan kategori 'Fasilitas & Sarana Kampus' dan jelaskan detail kerusakan fasilitas yang ditemukan. Tim fasilitas akan melakukan pengecekan dan perbaikan sesuai prioritas.",
      category: "Fasilitas"
    },
    {
      id: 20,
      title: "Jam Operasional Fasilitas Kampus",
      content:
        "Gedung kuliah: 06:00-22:00, Laboratorium: 07:00-21:00, Kantin: 07:00-19:00. Khusus akhir pekan, jam operasional dapat berbeda.",
      category: "Fasilitas"
    },
    
    // Kategori Kemahasiswaan
    {
      id: 21,
      title: "Panduan Pengajuan SKPI",
      content:
        "Lakukan pendaftaran online di portal kemahasiswaan. Pastikan semua persyaratan telah dipenuhi sebelum pengajuan. Proses verifikasi maksimal 7 hari kerja.",
      category: "Kemahasiswaan"
    },
    {
      id: 22,
      title: "Prosedur Pengajuan Surat Aktif Kuliah",
      content:
        "Login ke portal kemahasiswaan, pilih menu surat aktif kuliah, lalu isi formulir dan ajukan. Surat akan dikirim ke email anda setelah disetujui.",
      category: "Kemahasiswaan"
    },
    
    // Kategori Perpustakaan
    {
      id: 23,
      title: "Cara Peminjaman Buku",
      content:
        "Login ke sistem perpustakaan dengan NIM dan password, gunakan fitur 'cari buku', pilih buku yang diinginkan, lalu datang ke meja peminjaman dengan membawa KTM.",
      category: "Perpustakaan"
    },
    {
      id: 24,
      title: "Prosedur Pengembalian Buku",
      content:
        "Kembalikan buku ke meja pengembalian perpustakaan. Pastikan buku tidak rusak atau hilang. Denda akan dikenakan sesuai peraturan perpustakaan jika terlambat mengembalikan.",
      category: "Perpustakaan"
    },
    
    // Kategori SDM / Dosen & Staff
    {
      id: 25,
      title: "Prosedur Cuti Dosen/Staff",
      content:
        "Ajukan permohonan cuti melalui sistem HR. Untuk dosen, pastikan pengganti kelas telah disiapkan sebelumnya. Proses persetujuan maksimal 3 hari kerja.",
      category: "SDM"
    },
    {
      id: 26,
      title: "Panduan Penilaian Kinerja",
      content:
        "Penilaian kinerja dilakukan setiap akhir semester. Dosen/Staff akan mendapatkan notifikasi melalui sistem untuk mengisi form penilaian diri sendiri.",
      category: "SDM"
    },
    
    // Kategori Umum
    {
      id: 27,
      title: "Kebijakan Pengunjung Kampus",
      content:
        "Pengunjung wajib melapor ke security dan menunjukkan identitas. Dilarang membawa makanan/minuman dari luar ke gedung kuliah dan laboratorium.",
      category: "Umum"
    },
    {
      id: 28,
      title: "Jam Masuk dan Keluar Kampus",
      content:
        "Jam masuk kampus: 06:00-23:00. Khusus mahasiswa, jam operasional kampus terbatas pada jam 06:00-20:00. Akses ke dalam kampus akan dibatasi di luar jam tersebut.",
      category: "Umum"
    },
  ];

 
  const filteredArticles = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) &&
    (selectedCategory === "Semua" || a.category === selectedCategory)
  );

  return (
    <div className="min-h-screen bg-white">
      <NavDashboard />

      <div className="p-6 max-w-4xl mx-auto">
        {}
        <h1 className="text-3xl font-bold text-[#0F50A1] mb-6">
          Knowledge Base (FAQ)
        </h1>

        {/* Filter Kategori */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "Semua"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("Semua")}
            >
              Semua
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "IT"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("IT")}
            >
              IT Support
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "HR"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("HR")}
            >
              HR
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "Keuangan"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("Keuangan")}
            >
              Keuangan
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "Akademik"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("Akademik")}
            >
              Akademik
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "Fasilitas"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("Fasilitas")}
            >
              Fasilitas & Sarana Kampus
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "Kemahasiswaan"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("Kemahasiswaan")}
            >
              Kemahasiswaan
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "Perpustakaan"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("Perpustakaan")}
            >
              Perpustakaan
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "SDM"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("SDM")}
            >
              SDM / Dosen & Staff
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === "Umum"
                  ? "bg-[#0F50A1] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory("Umum")}
            >
              Lain-lain / Umum
            </button>
          </div>
        </div>

        {/* Search Box */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="🔍 Cari artikel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 px-4 py-2 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-[#49B6B0]"
          />
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <div
                key={article.id}
                className="bg-[#F9FAFB] border border-gray-200 
                           shadow-sm rounded-lg p-4 cursor-pointer 
                           transition hover:shadow-md"
                onClick={() =>
                  setOpenArticle(openArticle === article.id ? null : article.id)
                }
              >
                <div className="flex justify-between items-start">
                  <h2 className="text-lg font-semibold text-[#1577B6]">
                    {article.title}
                  </h2>
                  <span className="text-gray-500 text-sm">
                    {openArticle === article.id ? "▲" : "▼"}
                  </span>
                </div>
                
                <div className="mt-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    article.category === "IT" ? "bg-blue-100 text-blue-800" :
                    article.category === "HR" ? "bg-purple-100 text-purple-800" :
                    article.category === "Keuangan" ? "bg-green-100 text-green-800" :
                    article.category === "Akademik" ? "bg-yellow-100 text-yellow-800" :
                    article.category === "Fasilitas" ? "bg-red-100 text-red-800" :
                    article.category === "Kemahasiswaan" ? "bg-indigo-100 text-indigo-800" :
                    article.category === "Perpustakaan" ? "bg-pink-100 text-pink-800" :
                    article.category === "SDM" ? "bg-teal-100 text-teal-800" :
                    article.category === "Umum" ? "bg-gray-100 text-gray-800" :
                    "bg-gray-100 text-gray-800"
                  }`}>
                    {article.category === "IT" ? "IT Support" :
                     article.category === "HR" ? "HR" :
                     article.category === "Keuangan" ? "Keuangan" :
                     article.category === "Akademik" ? "Akademik" :
                     article.category === "Fasilitas" ? "Fasilitas & Sarana Kampus" :
                     article.category === "Kemahasiswaan" ? "Kemahasiswaan" :
                     article.category === "Perpustakaan" ? "Perpustakaan" :
                     article.category === "SDM" ? "SDM / Dosen & Staff" :
                     article.category === "Umum" ? "Lain-lain / Umum" : "Umum"}
                  </span>
                </div>
                
                {openArticle === article.id && (
                  <p className="text-gray-600 mt-3">{article.content}</p>
                )}
              </div>
            ))
          ) : (
            <div className="md:col-span-2">
              <p className="text-gray-500 text-center">
                Artikel tidak ditemukan 😢
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
