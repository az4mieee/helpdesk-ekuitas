import React, { useEffect, useRef } from 'react';

export default function TicketDetailModal({ ticket, onClose, onSend, onDelete, handleChangeStatus, newMessage, setNewMessage, user, isAgencyView }) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [ticket?.messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() && onSend) {
      onSend(ticket.id);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleStatusChange = (newStatus) => {
    handleChangeStatus(ticket.id, newStatus);
  };

  if (!ticket) return null;

  return (
    <div className="fixed inset-0 flex items-start justify-center z-50 bg-transparent pt-10 p-4">
      <div className="w-full max-w-2xl rounded-lg shadow-xl flex flex-col max-h-[70vh] bg-white transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-gray-100 sticky top-0 bg-white rounded-t-lg">
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-500">ID Tiket: #{ticket.id}</p>
            <h2 className="text-xl font-bold text-gray-800 truncate">{ticket.judul || ticket.title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 bg-transparent hover:bg-gray-100 rounded-lg text-sm p-1.5 ml-4 inline-flex items-center"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
          </button>
        </div>
        
        {/* Content Body */}
        <div className="p-4 space-y-4 text-gray-800">
          {/* Ticket Info */}
          <div className="-mt-2 grid grid-cols-4 gap-2 text-xs">
            <div className="flex flex-col items-center text-center">
              <svg className="w-4 h-4 mb-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <p className="text-gray-500">Tanggal</p>
              <p className="text-gray-700 font-medium">{new Date(ticket.tanggal).toLocaleDateString('id-ID')}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <svg className="w-4 h-4 mb-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
              </svg>
              <p className="text-gray-500">Kategori</p>
              <p className="text-gray-700 font-medium">{ticket.kategori}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <svg className="w-4 h-4 mb-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
              <p className="text-gray-500">Unit</p>
              <p className="text-gray-700 font-medium">{ticket.unit || 'Umum'}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <svg className="w-4 h-4 mb-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p className="text-gray-500">Status</p>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold mt-1 ${
                  ticket.status === 'Aktif' ? 'bg-[#F6E603] text-black' :
                  ticket.status === 'Proses' ? 'bg-[#6FD36A] text-black' :
                  ticket.status === 'Selesai' ? 'bg-[#5A5858] text-white' :
                  'bg-gray-300 text-black'
                }`}>
                {ticket.status}
              </span>
            </div>
          </div>

          {isAgencyView && ticket.userId && (
            <div>
              <p className="text-xs text-gray-500">Dibuat oleh</p>
              <p className="text-gray-700 font-medium text-sm">
                {(() => {
                  const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
                  const ticketCreator = helpdeskData.users.find(u => u.id === ticket.userId);
                  return ticketCreator ? ticketCreator.username : 'Pengguna';
                })()}
              </p>
            </div>
          )}

          {/* Description */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">Deskripsi Masalah</p>
            <div className="text-sm text-gray-600 whitespace-pre-wrap">
              {ticket.deskripsi}
            </div>
          </div>

          {/* Status Change (for agency) */}
          {isAgencyView && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ubah Status Tiket</label>
              <select
                value={ticket.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F50A1] bg-white text-gray-800"
              >
                <option value="Aktif">Aktif</option>
                <option value="Proses">Proses</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          )}

          {/* Communication */}
          <div className="flex-1 min-h-0">
            <p className="text-sm font-medium text-gray-700 mb-1">Percakapan</p>
            <div className="space-y-3 h-32 overflow-y-auto rounded-lg p-3 bg-gray-50">
              {ticket.messages && ticket.messages.length > 0 ? (
                ticket.messages.map((msg, index) => (
                  <div 
                    key={index} 
                    className={`flex flex-col text-sm max-w-[85%] ${msg.from === 'User' ? 'items-start' : 'items-end ml-auto'}`}>
                    <div className={`p-2 rounded-lg ${msg.from === 'User' ? 'bg-blue-100 text-gray-800 rounded-bl-none' : 'bg-green-100 text-gray-800 rounded-br-none'}`}>
                      <p>{msg.text}</p>
                    </div>
                    <span className="text-xs text-gray-500 mt-1 px-1">
                      {msg.from === 'User' ? (user?.isAgency ? 'Pengguna' : 'Anda') : 'Petugas'} - {new Date(msg.tanggal).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center text-xs text-gray-500 py-2">Belum ada percakapan</div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>

        {/* Footer / Actions */}
        <div className="p-4 border-t border-gray-100 sticky bottom-0 bg-white rounded-b-lg space-y-2">
          <textarea
            className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0F50A1] resize-none bg-white text-gray-800"
            placeholder="Tulis balasan..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            rows="2"
          />
          <div className="flex justify-between items-center">
            {!isAgencyView && ticket.status === 'Selesai' ? (
                <button
                  onClick={() => {
                    if (window.confirm("Apakah Anda yakin ingin menghapus tiket ini?")) {
                      onDelete(ticket.id);
                    }
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
                >
                  Hapus Tiket
                </button>
            ) : (<div></div>) /* Placeholder to keep justify-between working */}
            <button
              className="bg-[#0F50A1] text-white px-5 py-2 rounded-lg hover:bg-[#0d448c] transition text-sm font-medium shadow-sm"
              onClick={handleSendMessage}
              type="button"
            >
              Kirim Pesan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}