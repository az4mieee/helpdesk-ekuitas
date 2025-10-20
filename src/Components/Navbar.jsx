import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NotificationModal from "./ui/NotificationModal";

export default function Navbar() {
  const navigate = useNavigate();
  const [notificationCount, setNotificationCount] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const handleNotificationClick = () => {
    setNotificationCount(0);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <nav className="w-full bg-gray-800 text-white px-6 py-3 flex items-center shadow-md">
      <h1 className="text-xl font-bold ml-10">Helpdesk System</h1>
      <div className="ml-auto flex items-center gap-4">
        <button
          className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded flex items-center gap-2"
          onClick={handleNotificationClick}
        >
          🔔
          {notificationCount > 0 && (
            <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {notificationCount}
            </span>
          )}
          Notifikasi
        </button>
        <button
          className="bg-red-600 hover:bg-green-700 px-3 py-1 rounded"
          onClick={() => navigate("/")}
        >
          Logout
        </button>
      </div>
      <NotificationModal isOpen={showModal} onClose={handleCloseModal}>
        <h2 className="text-xl font-bold mb-4 text-gray-800">Notifikasi Anda</h2>
        <p className="text-gray-700">Anda tidak memiliki notifikasi baru.</p>
      </NotificationModal>
    </nav>
  );
}