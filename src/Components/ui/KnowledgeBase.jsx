import React from 'react';

export default function KnowledgeBase() {
  return (
    <div className="p-4 text-gray-800">
      <h3 className="text-xl font-bold mb-4">Basis Pengetahuan</h3>
      <p>Temukan jawaban atas pertanyaan umum Anda di sini.</p>
      <ul className="list-disc list-inside mt-4 space-y-2">
        <li>Cara reset password</li>
        <li>Panduan penggunaan sistem SIAKAD</li>
        <li>Informasi layanan IT</li>
      </ul>
    </div>
  );
}