import React, { useState, useEffect, useRef, useMemo } from "react";
import NavDashboard from "../components/ui/NavDashboard";
import TicketDetailModal from '../Components/ui/TicketDetailModal';
import KanbanColumn from '../Components/ui/KanbanColumn';
import { motion } from "framer-motion";

const getStatusBadge = (status) => {
  switch (status) {
    case "Aktif":
      return "bg-[#F6E603] text-black font-bold";
    case "Proses":
      return "bg-[#6FD36A] text-black font-bold";
    case "Selesai":
      return "bg-[#5A5858] text-white font-bold";
    default:
      return "bg-gray-300 text-black";
  }
};

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [tickets, setTickets] = useState([]);
  const [filterStatuses, setFilterStatuses] = useState(["Semua"]);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [kategori, setKategori] = useState("");
  const [file, setFile] = useState(null);
  const [selected, setSelected] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const dropdownRef = useRef(null);
  const createTicketButtonRef = useRef(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    
    if (loggedInUser) {
      setUser(loggedInUser);
      const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
      
      if (loggedInUser.isAgency) {
        const allTickets = [];
        for (const userId in helpdeskData.tickets) {
          allTickets.push(...helpdeskData.tickets[userId].map(ticket => ({
            ...ticket,
            userId: parseInt(userId)
          })));
        }
        setTickets(allTickets);
      } else {
        const userTickets = helpdeskData.tickets[loggedInUser.id] || [];
        setTickets(userTickets);
      }
    } else {
      // If no logged in user, redirect to login page
      window.location.href = "/login";
    }

    const pollingInterval = setInterval(() => {
      const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
      const currentLoggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      if (currentLoggedInUser) {
        if (currentLoggedInUser.isAgency) {
          const allTickets = [];
          for (const userId in helpdeskData.tickets) {
            allTickets.push(...helpdeskData.tickets[userId].map(ticket => ({
              ...ticket,
              userId: parseInt(userId)
            })));
          }
          setTickets(allTickets);
        } else {
          const userTickets = helpdeskData.tickets[currentLoggedInUser.id] || [];
          setTickets(userTickets);
        }
      } else {
        // If no logged in user found during polling, redirect to login page
        window.location.href = "/login";
      }
    }, 5000);

    // Add event listener for logout event
    const handleUserLoggedOut = () => {
      const currentLoggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      if (!currentLoggedInUser) {
        window.location.href = "/login";
      }
    };
    
    window.addEventListener("userLoggedOut", handleUserLoggedOut);

    const handleClickOutside = (event) => {
      if (
        (dropdownRef.current && dropdownRef.current.contains(event.target)) ||
        (createTicketButtonRef.current && createTicketButtonRef.current.contains(event.target))
      ) {
        return;
      }
      if (showModal || selected) return;
      setOpenDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      clearInterval(pollingInterval);
      window.removeEventListener("userLoggedOut", handleUserLoggedOut);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleFilterChange = (status) => {
    if (status === "Semua") {
      setFilterStatuses(["Semua"]);
    } else {
      let newFilters = [...filterStatuses];
      if (newFilters.includes("Semua")) {
        newFilters = [];
      }
      if (newFilters.includes(status)) {
        newFilters = newFilters.filter((s) => s !== status);
      } else {
        newFilters.push(status);
      }
      if (newFilters.length === 0) {
        newFilters = ["Semua"];
      }
      setFilterStatuses(newFilters);
    }
  };

  const filtered = useMemo(() => {
    const TEN_MINUTES = 10 * 60 * 1000;
    const now = new Date();
    const isRecent = (ticket) => {
      const ticketDate = new Date(ticket.tanggal);
      return (now - ticketDate) < TEN_MINUTES;
    };

    return tickets.filter((t) => {
      const matchSearch = (t.title || t.judul).toLowerCase().includes(search.toLowerCase());
      
      if (filterStatuses.includes("Semua")) {
        return matchSearch;
      }

      const matchStatus = 
        (filterStatuses.includes("Terbaru") && t.status === "Aktif" && isRecent(t)) ||
        filterStatuses.includes(t.status);
        
      return matchSearch && matchStatus;
    });
  }, [tickets, search, filterStatuses]);

  const categories = useMemo(() => {
    const TEN_MINUTES = 10 * 60 * 1000;
    const now = new Date();
    const isRecent = (ticket) => {
      const ticketDate = new Date(ticket.tanggal);
      return now - ticketDate < TEN_MINUTES;
    };

    return {
      Terbaru: filtered.filter((t) => t.status === "Aktif" && isRecent(t)),
      Aktif: filtered.filter((t) => t.status === "Aktif" && !isRecent(t)),
      Proses: filtered.filter((t) => t.status === "Proses"),
      Selesai: filtered.filter((t) => t.status === "Selesai"),
    };
  }, [filtered]);

  const unitMapping = {
    IT: "Agent IT Support",
    HR: "Agent HR",
    Keuangan: "Agent Keuangan",
    Akademik: "Agent Akademik",
    Fasilitas: "Agent Fasilitas & Sarana Kampus",
    Kemahasiswaan: "Agent Kemahasiswaan",
    Perpustakaan: "Agent Perpustakaan",
    SDM: "Agent SDM / Dosen & Staff",
    Umum: "Agent Lain-lain / Umum",
  };

  const handleSubmit = (e) => {
    console.log("handleSubmit dipanggil");
    e.preventDefault();
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    console.log("loggedInUser:", loggedInUser);
    if (!loggedInUser) {
      alert("Anda harus login untuk membuat tiket.");
      return;
    }

    const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
    const tiketBaru = {
      id: Date.now(),
      userId: loggedInUser.id,
      title: judul,
      deskripsi,
      kategori,
      unit: unitMapping[kategori] || "Agent Umum",
      file: file ? file.name : null,
      status: "Aktif",
      tanggal: new Date().toISOString(),
      messages: [] // Awalnya tidak ada pesan
    };

    const userTickets = helpdeskData.tickets[loggedInUser.id] || [];
    const updatedTickets = [tiketBaru, ...userTickets];
    helpdeskData.tickets[loggedInUser.id] = updatedTickets;
    localStorage.setItem('helpdeskData', JSON.stringify(helpdeskData));
    
    if (!loggedInUser.isAgency) {
      setTickets(updatedTickets);
    }

    // Create notification for agency only when a new ticket is created
    const ticketHelpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
    const userSender = ticketHelpdeskData.users.find(u => u.id === loggedInUser.id);
    const senderName = userSender ? userSender.username : 'User';
    
    console.log("Membuat notifikasi pembuatan tiket:", { senderName, title: tiketBaru.title });
    
    const existingNotif = JSON.parse(localStorage.getItem("notifications")) || [];
    let updatedNotif = [...existingNotif];
    
    // Only send notification to agency when a new ticket is created
    const agencyNotif = {
      id: Date.now(),
      ticketId: tiketBaru.id,
      text: `Tiket baru dibuat oleh ${senderName}: ${tiketBaru.title}`,
      tanggal: new Date().toISOString(),
      agencyRead: false,
      userRead: true, // Mark as read for user since they created it
      forUserId: 'agency',
      type: 'new_ticket'
    };
    
    updatedNotif = [agencyNotif, ...updatedNotif];
    
    localStorage.setItem("notifications", JSON.stringify(updatedNotif));
    console.log("Notifikasi disimpan ke localStorage:", JSON.parse(localStorage.getItem("notifications")));
    
    window.dispatchEvent(new Event("notificationsUpdated"));
    console.log("Event notificationsUpdated dipicu");

    setJudul("");
    setDeskripsi("");
    setKategori("");
    setFile(null);
    setShowModal(false);
  };

  const timeAgo = (dateString) => {
    const now = new Date();
    const past = new Date(dateString);
    const diff = Math.floor((now - past) / 1000);

    if (diff < 60) return `${diff} detik yang lalu`;
    if (diff < 3600) return `${Math.floor(diff / 60)} menit yang lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} jam yang lalu`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} hari yang lalu`;
    return past.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };



  const updateTickets = (newTickets) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
      const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
      
      if (loggedInUser.isAgency) {
        // Untuk agensi, kita perlu mencari userId dari tiket dan update di tempat yang benar
        for (const userId in helpdeskData.tickets) {
          for (let i = 0; i < helpdeskData.tickets[userId].length; i++) {
            const ticketIndex = newTickets.findIndex(t => t.id === helpdeskData.tickets[userId][i].id);
            if (ticketIndex !== -1) {
              helpdeskData.tickets[userId][i] = newTickets[ticketIndex];
            }
          }
        }
      } else {
        // Untuk user, update tiket milik mereka sendiri
        helpdeskData.tickets[loggedInUser.id] = newTickets;
      }
      
      localStorage.setItem('helpdeskData', JSON.stringify(helpdeskData));
      setTickets(newTickets);
    }
  };

  const handleSend = (tiketId) => {
    if (newMessage.trim() === "") return;
    
    // Ambil data pengguna yang login saat ini
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      return;
    }
    
    const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
    let ticketFound = false;
    let ticketDetails = null;
    
    for (const userId in helpdeskData.tickets) {
      const userTicketIndex = helpdeskData.tickets[userId].findIndex(ticket => ticket.id === tiketId);
      if (userTicketIndex !== -1) {
        const ticket = helpdeskData.tickets[userId][userTicketIndex];
        // Jika agen mengirim pesan pertama kali ke tiket yang statusnya Aktif, tandai sebagai ditangani
        if (loggedInUser.isAgency && ticket.status === 'Aktif' && (!ticket.messages || ticket.messages.length === 0)) {
          ticket.handler = loggedInUser.username || 'Agen';
        }
        // Tambahkan pesan baru
        ticket.messages = [
          ...(ticket.messages || []),
          {
            from: loggedInUser.isAgency ? "Agent" : "User",
            text: newMessage,
            tanggal: new Date().toISOString()
          }
        ];
        ticketDetails = { ...ticket, userId: parseInt(userId) };
        ticketFound = true;
        break;
      }
    }
    
    if (ticketFound) {
      localStorage.setItem('helpdeskData', JSON.stringify(helpdeskData));
      
      const updatedTickets = tickets.map((t) =>
        t.id === tiketId
          ? { ...t, messages: [...(t.messages || []), { 
              from: loggedInUser.isAgency ? "Agent" : "User", 
              text: newMessage, 
              tanggal: new Date().toISOString() 
            }] }
          : t
      );
      setTickets(updatedTickets);
      
      // Buat notifikasi jika ticketDetails ditemukan
      if (ticketDetails) {
        const existingNotif = JSON.parse(localStorage.getItem("notifications")) || [];
        let updatedNotif = [...existingNotif];
        
        // Ambil nama pengirim
        const senderName = loggedInUser.username || (loggedInUser.isAgency ? 'Agen' : 'User');
        
        // Determine notification recipient and message based on sender
        let notification = null;
        if (loggedInUser.isAgency) {
          // Agency sending message -> notification to user
          notification = {
            id: Date.now(),
            ticketId: tiketId,
            text: `Balasan dari ${senderName} untuk tiket "${ticketDetails.title || ticketDetails.judul}"`,
            tanggal: new Date().toISOString(),
            agencyRead: true, // Agency has sent this, so it's marked as read for agencies
            userRead: false,  // User has not read this yet
            forUserId: ticketDetails.userId, // Target the user who created the ticket
            type: 'message_reply' // Added type for better notification handling
          };
        } else {
          // User sending message -> notification to agency
          notification = {
            id: Date.now(),
            ticketId: tiketId,
            text: `Pesan baru dari ${senderName} pada tiket "${ticketDetails.title || ticketDetails.judul}"`,
            tanggal: new Date().toISOString(),
            agencyRead: false, // Agency has not read this yet
            userRead: true,    // User has sent this, so it's marked as read for users
            forUserId: 'agency', // Target all agencies
            type: 'message_received' // Added type for better notification handling
          };
        }
        
        // Tambahkan notifikasi ke daftar
        updatedNotif = [notification, ...updatedNotif];
        localStorage.setItem("notifications", JSON.stringify(updatedNotif));
        
        // Trigger the event to update UI
        window.dispatchEvent(new Event("notificationsUpdated"));
      }
    }
    
    setNewMessage("");
  };

  const handleChangeStatus = (ticketId, newStatus) => {
    const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
    
    let ticketUpdated = false;
    let ticketDetails = null;
    
    for (const userId in helpdeskData.tickets) {
      const userTickets = helpdeskData.tickets[userId];
      const ticketIndex = userTickets.findIndex(ticket => ticket.id === ticketId);
      
      if (ticketIndex !== -1) {
        ticketDetails = { ...userTickets[ticketIndex], userId: parseInt(userId) };
        // Tambahkan informasi penangan tiket (agen) saat status diubah ke Proses atau Selesai
        const updatedTicket = { ...userTickets[ticketIndex], status: newStatus };
        // Tetapkan handler saat status berubah dari 'Aktif' ke 'Proses' (inisiasi penanganan)
        if ((ticketDetails.status === 'Aktif' || !ticketDetails.status) && newStatus === 'Proses') {
          updatedTicket.handler = user?.username || 'Agen'; // Simpan nama agen yang mulai menangani
        } else if (newStatus === 'Proses' || newStatus === 'Selesai') {
          // Jika sebelumnya sudah ada handler, pertahankan, jika tidak, tetapkan handler
          if (!updatedTicket.handler) {
            updatedTicket.handler = user?.username || 'Agen';
          }
        }
        userTickets[ticketIndex] = updatedTicket;
        ticketUpdated = true;
        break;
      }
    }
    
    if (ticketUpdated && ticketDetails) {
      localStorage.setItem('helpdeskData', JSON.stringify(helpdeskData));
      
      const updatedTickets = tickets.map(ticket => 
        ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
      );
      setTickets(updatedTickets);
      
      const statusHelpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
      const userSender = statusHelpdeskData.users.find(u => u.isAgency === true);
      const senderName = userSender ? userSender.username : 'Agen';
      
      const existingNotif = JSON.parse(localStorage.getItem("notifications")) || [];
      let updatedNotif = [...existingNotif];
      
      const userNotif = {
        id: Date.now(),
        ticketId: ticketId,
        text: `Status tiket "${ticketDetails.title || ticketDetails.judul}" telah diubah menjadi ${newStatus} oleh ${senderName}`,
        tanggal: new Date().toISOString(),
        agencyRead: true,
        userRead: false,
        forUserId: ticketDetails.userId
      };
      
      const agencyNotif = {
        id: Date.now() + 1,
        ticketId: ticketId,
        text: `Anda mengubah status tiket "${ticketDetails.title || ticketDetails.judul}" menjadi ${newStatus}`,
        tanggal: new Date().toISOString(),
        agencyRead: false,
        userRead: true,
        forUserId: 'agency'
      };
      
      updatedNotif = [userNotif, agencyNotif, ...updatedNotif];
      
      localStorage.setItem("notifications", JSON.stringify(updatedNotif));
      window.dispatchEvent(new Event("notificationsUpdated"));
    }
  };

  const handleDeleteTicket = (ticketId) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus tiket ini?")) {
      return;
    }

    const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };

    // Temukan dan hapus tiket dari data
    let ticketDeleted = false;
    let ticketDetails = null;

    for (const userId in helpdeskData.tickets) {
      const userTickets = helpdeskData.tickets[userId];
      const ticketIndex = userTickets.findIndex(ticket => ticket.id === ticketId);

      if (ticketIndex !== -1) {
        ticketDetails = { ...userTickets[ticketIndex], userId: parseInt(userId) };
        helpdeskData.tickets[userId].splice(ticketIndex, 1);
        ticketDeleted = true;
        break;
      }
    }

    if (ticketDeleted) {
      localStorage.setItem('helpdeskData', JSON.stringify(helpdeskData));

      // Update state lokal
      const updatedTickets = tickets.filter(ticket => ticket.id !== ticketId);
      setTickets(updatedTickets);

      // Jika tiket yang dihapus adalah tiket yang sedang ditampilkan di modal, tutup modal
      if (selected === ticketId) {
        setSelected(null);
      }

      // Buat notifikasi bahwa tiket telah dihapus
      if (ticketDetails) {
        const deleteHelpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
        const userSender = deleteHelpdeskData.users.find(u => u.id === user.id);
        const senderName = userSender ? userSender.username : 'User';

        const existingNotif = JSON.parse(localStorage.getItem("notifications")) || [];
        let updatedNotif = [...existingNotif];
        
        const agencyNotif = {
          id: Date.now(),
          ticketId: ticketId,
          text: `Tiket "${ticketDetails.title || ticketDetails.judul}" telah dihapus oleh ${senderName}`,
          tanggal: new Date().toISOString(),
          agencyRead: false,
          userRead: true,
          forUserId: 'agency'
        };

        updatedNotif = [agencyNotif, ...updatedNotif];
        
        localStorage.setItem("notifications", JSON.stringify(updatedNotif));
        window.dispatchEvent(new Event("notificationsUpdated"));
      }
    }
  };

  const currentSelectedTicket = useMemo(() => {
    return tickets.find((t) => t.id === selected);
  }, [selected, tickets]);

  const openTicketDetails = (ticket) => {
    setSelected(ticket.id);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <NavDashboard onNotificationTicketClick={setSelected} />
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Selamat Datang, {user ? (user.isAgency ? user.username : user.username) : "Pengguna"}!
        </h1>
        <p className="text-gray-600">
          {user?.isAgency ? "Di sini Anda dapat mengelola semua tiket." : "Semoga harimu luar biasa. Di sini Anda dapat mengelola tiket Anda."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 px-6">
        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-500">Total Tiket</h3>
            <p className="text-3xl font-bold text-[#5A5858]">{tickets.length}</p>
          </div>
          <div className="bg-[#0F50A1] p-3 rounded-full">
            <svg className="w-6 h-6 text-[#56B7DE]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 00-2-2H5z"></path>
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-500">Tiket Terbaru</h3>
            <p className="text-3xl font-bold text-[#5A5858]">{categories.Terbaru.length}</p>
          </div>
          <div className="bg-[#56B7DE] p-3 rounded-full">
            <svg className="w-6 h-6 text-[#1577B6]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-500">Tiket Aktif</h3>
            <p className="text-3xl font-bold text-[#5A5858]">{categories.Aktif.length}</p>
          </div>
          <div className="bg-[#6FD36A] p-3 rounded-full">
            <svg className="w-6 h-6 text-[#5A5858]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-500">Tiket Diproses</h3>
            <p className="text-3xl font-bold text-[#5A5858]">{categories.Proses.length}</p>
          </div>
          <div className="bg-[#F6E603] p-3 rounded-full">
            <svg className="w-6 h-6 text-[#56B7DE]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-500">Tiket Selesai</h3>
            <p className="text-3xl font-bold text-[#5A5858]">{categories.Selesai.length}</p>
          </div>
          <div className="bg-[#5A5858] p-3 rounded-full">
            <svg className="w-6 h-6 text-[#F6E603]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm mx-6 my-6">
        {user?.isAgency ? (
          <>
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 space-y-4 md:space-y-0">
              <div className="flex flex-col md:flex-row w-full md:w-auto space-y-4 md:space-y-0 md:space-x-4">
                <input
                  type="text"
                  placeholder="Cari tiket..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="border px-3 py-2 rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-[#1577B6]"
                />
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setOpenDropdown(!openDropdown)}
                    className="border px-4 py-2 rounded-lg flex items-center justify-center space-x-2 w-full"
                  >
                    <span>Filter Status</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                  {openDropdown && (
                    <div className="absolute mt-2 w-48 bg-white rounded-lg shadow-xl z-10">
                      <label className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <input 
                          type="checkbox" 
                          className="mr-2" 
                          onChange={() => handleFilterChange("Aktif")} 
                          checked={filterStatuses.includes("Aktif")} 
                        />
                        Aktif
                      </label>
                      <label className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <input 
                          type="checkbox" 
                          className="mr-2" 
                          onChange={() => handleFilterChange("Proses")} 
                          checked={filterStatuses.includes("Proses")} 
                        />
                        Diproses
                      </label>
                      <label className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <input 
                          type="checkbox" 
                          className="mr-2" 
                          onChange={() => handleFilterChange("Selesai")} 
                          checked={filterStatuses.includes("Selesai")} 
                        />
                        Selesai
                      </label>
                      <div className="border-t border-gray-200"></div>
                      <a 
                        href="#" 
                        onClick={(e) => { 
                          e.preventDefault(); 
                          handleFilterChange("Semua"); 
                          setOpenDropdown(false); 
                        }} 
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Hapus Filter
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#0F50A1] mb-4">Daftar Tiket</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.keys(categories).map(status => (
                  <KanbanColumn 
                    key={status} 
                    status={status} 
                    tickets={categories[status]} 
                    isAgencyView={true} 
                    onViewDetails={openTicketDetails}
                    timeAgo={timeAgo}
                  />
                ))}
              </div>
            </div>
            <div className="mt-4">
              <h2 className="text-xl font-bold text-[#0F50A1] mb-4">Daftar Semua Tiket</h2>
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3">ID Tiket</th>
                        <th scope="col" className="px-6 py-3">User</th>
                        <th scope="col" className="px-6 py-3">Judul</th>
                        <th scope="col" className="px-6 py-3">Deskripsi</th>
                        <th scope="col" className="px-6 py-3">Kategori</th>
                        <th scope="col" className="px-6 py-3">Status</th>
                        <th scope="col" className="px-6 py-3">Tanggal</th>
                        <th scope="col" className="px-6 py-3 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.length > 0 ? (
                        filtered.map((t) => (
                          <tr key={t.id} className="bg-white border-b hover:bg-gray-50">
                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                              #{t.id}
                            </th>
                            <td className="px-6 py-4">
                              {(() => {
                                const helpdeskData = JSON.parse(localStorage.getItem('helpdeskData')) || { users: [], tickets: {} };
                                const user = helpdeskData.users.find(u => u.id === t.userId);
                                return user ? user.username : 'User Tidak Ditemukan';
                              })()}
                            </td>
                            <td className="px-6 py-4">
                              {t.judul}
                            </td>
                            <td className="px-6 py-4 truncate max-w-xs">
                              {t.deskripsi}
                            </td>
                            <td className="px-6 py-4">
                              {t.kategori}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(t.status)}`}>
                                {t.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              {new Date(t.tanggal).toLocaleDateString("id-ID")}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <div className="flex justify-center space-x-2">
                                <button
                                  onClick={() => openTicketDetails(t)}
                                  className="text-blue-600 hover:text-blue-800 transition duration-300"
                                  aria-label="Lihat Detail"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                  </svg>
                                </button>
                                {/* Tombol hapus hanya muncul jika status tiket adalah "Selesai" dan user adalah user biasa */}
                                {!user?.isAgency && t.status === "Selesai" && (
                                  <button
                                    onClick={() => handleDeleteTicket(t.id)}
                                    className="text-red-600 hover:text-red-800 transition duration-300"
                                    aria-label="Hapus Tiket"
                                  >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                    </svg>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                            Tidak ada tiket yang cocok dengan filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-100 rounded-xl p-4 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-center border-b pb-1 mb-2 w-full"> Tiket Terbaru</h2>
                </div>
                <ul className="space-y-3 overflow-y-auto min-h-[200px]">
                  {categories.Terbaru.length > 0 ? (
                    categories.Terbaru.map((t) => (
                      <li 
                        key={t.id} 
                        onClick={() => openTicketDetails(t)} 
                        className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-purple-500 cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <p className="font-semibold text-gray-800">{t.title || t.judul}</p>
                        <p className="text-xs text-gray-500 mt-1">{timeAgo(t.tanggal)}</p>
                      </li>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 text-center mt-4">Tidak ada tiket terbaru</p>
                  )}
                </ul>
              </div>

              <div className="bg-gray-100 rounded-xl p-4 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-center border-b pb-1 mb-2 w-full">Tiket Aktif</h2>
                </div>
                <ul className="space-y-3 overflow-y-auto min-h-[200px]">
                  {categories.Aktif.length > 0 ? (
                    categories.Aktif.map((t) => (
                      <li 
                        key={t.id} 
                        onClick={() => openTicketDetails(t)} 
                        className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-green-500 cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <p className="font-semibold text-gray-800">{t.title || t.judul}</p>
                        <p className="text-xs text-gray-500 mt-1">{timeAgo(t.tanggal)}</p>
                      </li>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 text-center mt-4">Tidak ada tiket aktif</p>
                  )}
                </ul>
              </div>

              <div className="bg-gray-100 rounded-xl p-4 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-center border-b pb-1 mb-2 w-full"> Tiket Diproses</h2>
                </div>
                <ul className="space-y-3 overflow-y-auto min-h-[200px]">
                  {categories.Proses.length > 0 ? (
                    categories.Proses.map((t) => (
                      <li 
                        key={t.id} 
                        onClick={() => openTicketDetails(t)} 
                        className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-yellow-500 cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <p className="font-semibold text-gray-800">{t.title || t.judul}</p>
                        <p className="text-xs text-gray-500 mt-1">{timeAgo(t.tanggal)}</p>
                      </li>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 text-center mt-4">Tidak ada tiket diproses</p>
                  )}
                </ul>
              </div>

              <div className="bg-gray-100 rounded-xl p-4 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-center border-b pb-1 mb-2 w-full"> Tiket Selesai</h2>
                </div>
                <ul className="space-y-3 overflow-y-auto min-h-[200px]">
                  {categories.Selesai.length > 0 ? (
                    categories.Selesai.map((t) => (
                      <li 
                        key={t.id} 
                        onClick={() => openTicketDetails(t)} 
                        className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-gray-500 cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <p className="font-semibold text-gray-800">{t.title || t.judul}</p>
                        <p className="text-xs text-gray-500 mt-1">{timeAgo(t.tanggal)}</p>
                      </li>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 text-center mt-4">Tidak ada tiket selesai</p>
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-4">
              <h2 className="text-xl font-bold text-[#0F50A1] mb-4">Daftar Semua Tiket</h2>
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 space-y-4 md:space-y-0">
                <div className="flex flex-col md:flex-row w-full md:w-auto space-y-4 md:space-y-0 md:space-x-4">
                  <input
                    type="text"
                    placeholder="Cari tiket..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border px-3 py-2 rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-[#1577B6]"
                  />
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setOpenDropdown(!openDropdown)}
                      className="border px-4 py-2 rounded-lg flex items-center justify-center space-x-2 w-full"
                    >
                      <span>Filter</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </button>
                    {openDropdown && (
                      <div className="absolute mt-2 w-48 bg-white rounded-lg shadow-xl z-10">
                        <label className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <input 
                            type="checkbox" 
                            className="mr-2" 
                            onChange={() => handleFilterChange("Aktif")} 
                            checked={!filterStatuses.includes("Semua") && filterStatuses.includes("Aktif")} 
                          />
                          Aktif
                        </label>
                        <label className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <input 
                            type="checkbox" 
                            className="mr-2" 
                            onChange={() => handleFilterChange("Terbaru")} 
                            checked={!filterStatuses.includes("Semua") && filterStatuses.includes("Terbaru")} 
                          />
                          Terbaru
                        </label>
                        <label className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <input 
                            type="checkbox" 
                            className="mr-2" 
                            onChange={() => handleFilterChange("Proses")} 
                            checked={!filterStatuses.includes("Semua") && filterStatuses.includes("Proses")} 
                          />
                          Proses
                        </label>
                        <label className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <input 
                            type="checkbox" 
                            className="mr-2" 
                            onChange={() => handleFilterChange("Selesai")} 
                            checked={!filterStatuses.includes("Semua") && filterStatuses.includes("Selesai")} 
                          />
                          Selesai
                        </label>
                        <div className="border-t border-gray-200"></div>
                        <a 
                          href="#" 
                          onClick={(e) => { 
                            e.preventDefault(); 
                            handleFilterChange("Semua"); 
                            setOpenDropdown(false); 
                          }} 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Hapus Filter
                        </a>
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(true)}
                  className="bg-gradient-to-r from-[#0F50A1] to-[#1577B6] text-white px-6 py-2 rounded-lg shadow hover:opacity-90 transition"
                  ref={createTicketButtonRef}
                >
                  Buat Tiket Baru
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3">ID Tiket</th>
                        <th scope="col" className="px-6 py-3">Judul</th>
                        <th scope="col" className="px-6 py-3">Deskripsi</th>
                        <th scope="col" className="px-6 py-3">Kategori</th>
                        <th scope="col" className="px-6 py-3">Status</th>
                        <th scope="col" className="px-6 py-3">Tanggal</th>
                        <th scope="col" className="px-6 py-3 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.length > 0 ? (
                        filtered.map((t) => (
                          <tr key={t.id} className="bg-white border-b hover:bg-gray-50">
                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                              #{t.id}
                            </th>
                            <td className="px-6 py-4">
                              {t.title || t.judul}
                            </td>
                            <td className="px-6 py-4 truncate max-w-xs">
                              {t.deskripsi}
                            </td>
                            <td className="px-6 py-4">
                              {t.kategori}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(t.status)}`}>
                                {t.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              {new Date(t.tanggal || t.createdAt).toLocaleDateString("id-ID")}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <div className="flex justify-center space-x-2">
                                <button
                                  onClick={() => openTicketDetails(t)}
                                  className="text-blue-600 hover:text-blue-800 transition duration-300"
                                  aria-label="Lihat Detail"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                  </svg>
                                </button>
                                {/* Tombol hapus hanya muncul jika status tiket adalah "Selesai" dan user adalah user biasa */}
                                {!user?.isAgency && t.status === "Selesai" && (
                                  <button
                                    onClick={() => handleDeleteTicket(t.id)}
                                    className="text-red-600 hover:text-red-800 transition duration-300"
                                    aria-label="Hapus Tiket"
                                  >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                    </svg>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                            Tidak ada tiket yang cocok dengan filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-60">
          <div className="bg-white w-full max-w-2xl rounded-lg shadow-lg p-6 relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-[#0F50A1]">Buat Tiket Baru</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Judul Tiket</label>
                <input
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F50A1]"
                  placeholder="Masukkan judul tiket"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Deskripsi</label>
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F50A1]"
                  placeholder="Jelaskan masalah Anda"
                  rows="4"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Kategori</label>
                <select
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F50A1]"
                  required
                >
                  <option value="">Pilih kategori</option>
                  <option value="IT">IT Support</option>
                  <option value="HR">HR</option>
                  <option value="Keuangan">Keuangan</option>
                  <option value="Akademik">Akademik</option>
                  <option value="Fasilitas">Fasilitas & Sarana Kampus</option>
                  <option value="Kemahasiswaan">Kemahasiswaan</option>
                  <option value="Perpustakaan">Perpustakaan</option>
                  <option value="SDM">SDM / Dosen & Staff</option>
                  <option value="Umum">Lain-lain / Umum</option>
                </select>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Lampiran (Opsional)</label>
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F50A1]"
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0F50A1] text-white rounded-md hover:bg-[#0d448c]"
                >
                  Buat Tiket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-60">
          <div className="bg-white w-full max-w-2xl rounded-lg shadow-lg p-6 relative">
            <TicketDetailModal
              ticket={currentSelectedTicket}
              onClose={() => setSelected(null)}
              onSend={handleSend}
              onDelete={handleDeleteTicket}
              newMessage={newMessage}
              setNewMessage={setNewMessage}
              user={user}
              handleChangeStatus={handleChangeStatus}
              isAgencyView={user?.isAgency || false}
            />
          </div>
        </div>
      )}
    </div>
  );
}