import React from 'react';

export default function Services() {
  return (
    <div className="p-4 text-gray-800">
      <h3 className="text-xl font-bold mb-4">Layanan Kami</h3>
      <p>Kami menyediakan berbagai layanan untuk mendukung civitas akademika:</p>
      <ul className="list-disc list-inside mt-4 space-y-2">
        <li>Dukungan Teknis (IT Support)</li>
        <li>Administrasi Akademik</li>
        <li>Konsultasi Keuangan Mahasiswa</li>
        <li>Bantuan Penggunaan Fasilitas Kampus</li>
      </ul>
    </div>
  );
}