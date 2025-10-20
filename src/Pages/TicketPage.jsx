
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NavDashboard from '../components/ui/NavDashboard';

const TicketPage = () => {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    setUser(loggedInUser);

    const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
    let foundTicket = null;
    let ticketUserId = null;
    
    for (const userId in helpdeskData.tickets) {
      const userTickets = helpdeskData.tickets[userId];
      const ticketIndex = userTickets.findIndex(t => t.id.toString() === id);
      if (ticketIndex !== -1) {
        foundTicket = { ...userTickets[ticketIndex] }; // Create a copy to avoid mutation
        ticketUserId = parseInt(userId);
        foundTicket.userId = ticketUserId; // Add userId to the ticket object to track who created it
        break;
      }
    }
    setTicket(foundTicket);
  }, [id]);

  if (!ticket) {
    return <div>Loading...</div>;
  }

  // Get the creator of the ticket directly in the JSX

  return (
    <div className="min-h-screen bg-gray-100">
      <NavDashboard />
      <div className="p-3 max-w-3xl mx-auto">
        <div className="mb-4">
          <h1 className="text-lg font-bold text-gray-800">Detail Tiket</h1>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-gray-50 border-b">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-gray-800 truncate">{ticket.title}</h2>
                <p className="text-gray-500 text-sm">ID Tiket: #{ticket.id}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                ticket.status === 'Aktif' ? 'bg-[#F6E603] text-black' :
                ticket.status === 'Proses' ? 'bg-[#6FD36A] text-black' :
                ticket.status === 'Selesai' ? 'bg-[#5A5858] text-white' :
                'bg-gray-300 text-black'
              }`}>
                {ticket.status}
              </span>
            </div>
          </div>
          
          {/* Content Grid */}
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2 flex-shrink-0">
                  <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Dibuat pada</div>
                  <div className="text-gray-800 text-sm">{new Date(ticket.tanggal || ticket.createdAt).toLocaleString("id-ID")}</div>
                </div>
              </div>
              
              {/* Show ticket creator information only for agency users */}
              {user && user.isAgency && (
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2 flex-shrink-0">
                    <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">Dibuat oleh</div>
                    <div className="text-gray-800 text-sm">
                      {(() => {
                        const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
                        const ticketCreator = helpdeskData.users.find(u => u.id === ticket.userId);
                        return ticketCreator ? ticketCreator.username : 'Pengguna';
                      })()}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-2 flex-shrink-0">
                  <svg className="w-3 h-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                  </svg>
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Kategori</div>
                  <div className="text-gray-800 text-sm">{ticket.kategori || 'Umum'}</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-2 flex-shrink-0">
                  <svg className="w-3 h-3 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path>
                  </svg>
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Unit</div>
                  <div className="text-gray-800 text-sm">{ticket.unit || 'Umum'}</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Description */}
          <div className="p-4 bg-gray-50 border-t">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                <svg className="w-3 h-3 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              Detail Tiket
            </h3>
            <div className="bg-white p-3 rounded-lg text-sm">
              <p className="text-gray-700 whitespace-pre-wrap">{ticket.deskripsi}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketPage;
