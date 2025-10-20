import { useState, useEffect, useRef, Fragment } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { saveProfileImage, getProfileImage, validateImageFile, fileToBase64 } from "../../utils/profileImageUtils";

export default function NavDashboard({ onNotificationTicketClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const navigate = useNavigate();
  const notificationRef = useRef(null);
  const profileRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
      setUser(loggedInUser);
      // Load profile image when user data is loaded
      const image = getProfileImage(loggedInUser.id);
      if (image) {
        setProfileImage(image);
      }
    }

    const loadNotifications = () => {
      const storedNotifications = JSON.parse(localStorage.getItem("notifications")) || [];
      // Filter notifikasi berdasarkan pengguna yang sedang login
      const filteredNotifications = storedNotifications.filter(notif => {
        // Jika notif.forUserId tidak ditentukan, tampilkan untuk semua orang
        if (!notif.forUserId) return true;
        
        // Jika notif.forUserId adalah 'agency' dan pengguna adalah agen
        if (notif.forUserId === 'agency' && loggedInUser?.isAgency) return true;
        
        // Jika notif.forUserId cocok dengan ID pengguna
        if (notif.forUserId === loggedInUser?.id) return true;
        
        return false;
      });
      
      // Transform notifications to have separate read status for user vs agency
      const transformedNotifications = filteredNotifications.map(notif => {
        // Maintain backward compatibility for existing notifications without separate read status
        if (typeof notif.read === 'boolean') {
          // Old format: single read property
          if (loggedInUser?.isAgency && notif.forUserId === 'agency') {
            // For agency user seeing agency notification, check agencyRead status
            return {
              ...notif,
              agencyRead: notif.read,
              userRead: false, // Default for userRead
              isRead: notif.read // Current user's read status
            };
          } else {
            // For user seeing user notification, check userRead status
            return {
              ...notif,
              agencyRead: false, // Default for agencyRead
              userRead: notif.read,
              isRead: notif.read // Current user's read status
            };
          }
        } else {
          // New format: separate read status
          let isRead = false;
          if (loggedInUser?.isAgency) {
            isRead = notif.agencyRead || false;
          } else {
            isRead = notif.userRead || false;
          }
          return {
            ...notif,
            isRead
          };
        }
      });
      
      // Show browser notifications for new unread messages
      if (notifications.length !== transformedNotifications.length) {
        const newNotifications = transformedNotifications.filter(
          notif => !notifications.some(existing => existing.id === notif.id)
        );
        
        newNotifications.forEach(notif => {
          if (!notif.isRead) {
            // Check if browser supports notifications and permission is granted
            if ("Notification" in window) {
              if (Notification.permission === "granted") {
                new Notification("Pesan Baru", {
                  body: notif.text,
                  icon: "/src/assets/ekuitas-new.png",
                  tag: `notif-${notif.id}`
                });
              } else if (Notification.permission !== "denied") {
                Notification.requestPermission().then(permission => {
                  if (permission === "granted") {
                    new Notification("Pesan Baru", {
                      body: notif.text,
                      icon: "/src/assets/ekuitas-new.png",
                      tag: `notif-${notif.id}`
                    });
                  }
                });
              }
            }
          }
        });
      }
      
      setNotifications(transformedNotifications);
    };

    loadNotifications();

    // Add click outside handler
    const handleClickOutside = (event) => {
      // Jika menu mobile sedang terbuka, sembunyikan dropdown notifikasi desktop
      if (isOpen) {
        setShowNotifications(false);
      } else if (notificationRef.current && !notificationRef.current.contains(event.target) &&
          profileRef.current && !profileRef.current.contains(event.target)) {
        setShowNotifications(false);
        setShowProfileDropdown(false);
      }
    };

    window.addEventListener("notificationsUpdated", loadNotifications);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("notificationsUpdated", loadNotifications);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notifications]);

  const userNotifications = notifications.filter(notif => notif.forUserId !== 'agency');
  const agencyNotifications = notifications.filter(notif => notif.forUserId === 'agency');
  const unreadUserNotificationsCount = userNotifications.filter(notif => !notif.isRead).length;
  const unreadAgencyNotificationsCount = agencyNotifications.filter(notif => !notif.isRead).length;
  const unreadNotificationsCount = unreadUserNotificationsCount + (user?.isAgency ? unreadAgencyNotificationsCount : 0);

  const handleNotificationClick = (notif) => {

    const isAgencyNotification = notif.forUserId === 'agency';
  
    if (!user?.isAgency || !isAgencyNotification) {

      const originalNotifications = JSON.parse(localStorage.getItem("notifications")) || [];
      const updatedNotifications = originalNotifications.map(n => {
        if (n.id === notif.id) {
          if (user?.isAgency) {

            return { ...n, agencyRead: true };
          } else {

            return { ...n, userRead: true };
          }
        }
        return n;
      });
      localStorage.setItem("notifications", JSON.stringify(updatedNotifications));
      
      setNotifications(prevNotifications => 
        prevNotifications.map(n => 
          n.id === notif.id ? { ...n, isRead: true } : n
        )
      );
    }
    
    // Call the prop function to open the ticket details modal in Dashboard.jsx
    if (onNotificationTicketClick) {
      onNotificationTicketClick(notif.ticketId);
    }
    // Close the notification dropdown after clicking
    setShowNotifications(false);
  };

  const markNotificationAsRead = (id) => {
    // Allow all users to mark notifications as read based on their type
    const originalNotifications = JSON.parse(localStorage.getItem("notifications")) || [];
    const notificationToMark = originalNotifications.find(notif => notif.id === id);
    if (notificationToMark) {
      const updatedNotifications = originalNotifications.map(notif =>
        notif.id === id ? { 
          ...notif, 
          ...(user?.isAgency ? { agencyRead: true } : { userRead: true }) 
        } : notif
      );
      localStorage.setItem("notifications", JSON.stringify(updatedNotifications));
      
      setNotifications(prevNotifications => 
        prevNotifications.map(notif => 
          notif.id === id ? { ...notif, isRead: true } : notif
        )
      );
    }
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("notifications");
    localStorage.removeItem("profileImages");
    // Update the user state to null immediately to reflect logout state
    setUser(null);
    // Dispatch a custom event to notify other parts of the app about logout
    window.dispatchEvent(new Event("userLoggedOut"));
    // Navigate immediately without setTimeout to ensure instant redirect
    navigate("/login");
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.isValid) {
      setUploadError(validation.error);
      return;
    }

    setUploadError("");
    setUploadingImage(true);

    try {
      const imageDataUrl = await fileToBase64(file);
      setProfileImage(imageDataUrl);
      saveProfileImage(user.id, imageDataUrl);
      
      // Update user data in localStorage to reflect new profile image
      const updatedUser = { ...user };
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    } catch (error) {
      setUploadError("Failed to process image. Please try again.");
      console.error("Error processing image:", error);
    } finally {
      setUploadingImage(false);
    }
  };

  const removeProfileImage = () => {
    setProfileImage(null);
    const profileImages = JSON.parse(localStorage.getItem('profileImages') || '{}');
    delete profileImages[user.id];
    localStorage.setItem('profileImages', JSON.stringify(profileImages));
  };

  return (
    <Fragment>
      <nav className="w-full bg-[#0F50A1] z-50 shadow-md py-3 px-4">
      <div className="container mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-2">
            <img
              src="/src/assets/ekuitas-new.png"
              alt="Logo Ekuitas"
              className="h-8 w-8 shadow-lg rounded-full"
            />
            <span className="text-white font-bold text-lg">Helpdesk Ekuitas</span>
          </div>

         
          <div className="hidden md:flex items-center justify-center space-x-8">
            <Link to="/dashboard" className="text-white font-bold hover:text-gray-200 transition">
              Dashboard
            </Link>
            {!user?.isAgency && (
              <Link to="/Faq" className="text-white font-bold hover:text-gray-200 transition">
                FAQ
              </Link>
            )}
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            {/* Notifikasi Icon */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-full bg-[#6FD36A]/10 hover:bg-[#6FD36A]/20 transition"
              >
                <svg className="w-6 h-6 text-[#6FD36A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full transform translate-x-1/2 -translate-y-1/2">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-20 overflow-hidden"
                >
                  <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-gray-800">Notifikasi</h3>
                    <button onClick={() => setShowNotifications(false)} className="text-gray-500 hover:text-gray-700">
                      ✕
                    </button>
                  </div>
                  <ul className="divide-y divide-gray-200 max-h-60 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notif) => (
                        <li
                          key={notif.id}
                          className={`p-4 cursor-pointer hover:bg-gray-50 ${notif.isRead ? 'text-gray-500' : 'font-semibold text-gray-800'}`}
                          onClick={() => handleNotificationClick(notif)}
                        >
                          <p>{notif.text}</p>
                          <p className="text-xs text-gray-400 mt-1">{new Date(notif.tanggal).toLocaleString()}</p>
                          {!notif.isRead && (
                            <button
                              onClick={(e) => { 
                                e.stopPropagation(); 
                                markNotificationAsRead(notif.id); 
                              }}
                              className={`text-xs mt-2 hover:underline ${
                                (user?.isAgency && notif.forUserId === 'agency') 
                                  ? 'text-green-500 hover:text-green-700' 
                                  : 'text-blue-500 hover:text-blue-700'
                              }`}
                            >
                              {user?.isAgency && notif.forUserId === 'agency' ? 'Tandai Sudah Dibaca' : 'Tandai Sudah Dibaca'}
                            </button>
                          )}
                        </li>
                      ))
                    ) : (
                      <li className="p-4 text-gray-500 text-center">Tidak ada Notifikasi</li>
                    )}
                  </ul>
                </motion.div>
              )}
            </div>

            {/* Profile dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {setShowProfileDropdown(!showProfileDropdown); setShowNotifications(false);}}
                className="relative p-2 rounded-full bg-[#6FD36A]/10 hover:bg-[#6FD36A]/20 transition flex items-center"
              >
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt="Profile" 
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <svg className="w-6 h-6 text-[#6FD36A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                  </svg>
                )}
              </button>
              
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-20 overflow-hidden">
                  <div className="px-4 py-2 border-b border-gray-200 flex items-center">
                    {profileImage ? (
                      <img 
                        src={profileImage} 
                        alt="Profile" 
                        className="w-8 h-8 rounded-full object-cover mr-3"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {user?.username || 'User'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user?.isAgency ? 'Agency' : 'User'}
                      </p>
                    </div>
                  </div>
                  <ul className="py-1">
                    <li>
                      <button
                        onClick={() => {setShowProfileModal(true); setShowProfileDropdown(false);}}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-start"
                      >
                        Profil
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

        
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => {
              setIsOpen(!isOpen);
              // Jika menu ditutup, pastikan notifikasi juga tertutup
              if(isOpen) {
                setShowNotifications(false);
              }
            }}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[#0F50A1] shadow-md px-4 py-3 space-y-2"
          >
            <div>
              <Link
                to="/dashboard"
                className="block py-2 text-white rounded-lg text-center hover:bg-gray-700 transition"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
            </div>
            {!user?.isAgency && (
              <div>
                <Link
                  to="/Faq"
                  className="block py-2 text-white rounded-lg text-center hover:bg-gray-700 transition"
                  onClick={() => setIsOpen(false)}
                >
                  FAQ
                </Link>
              </div>
            )}
            {/* Notification Button for Mobile */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  // Sembunyikan dropdown desktop jika sedang terbuka
                  setShowNotifications(!showNotifications);
                  // Hanya tampilkan notifikasi mobile saat menu terbuka
                }}
                className="block w-full py-2 text-white rounded-lg text-center hover:bg-gray-700 transition flex items-center justify-center px-4 relative"
              >
                <svg className="w-5 h-5 text-[#6FD36A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                </svg>
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full transform translate-x-1/2 -translate-y-1/2">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>
              {showNotifications && isOpen && (  // Hanya tampilkan notifikasi mobile jika menu terbuka
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 right-0 mt-2 bg-white rounded-lg shadow-xl z-30 overflow-hidden max-h-60 overflow-y-auto"
                >
                  <div className="p-3 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                    <h3 className="font-bold text-md text-gray-800">Notifications</h3>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowNotifications(false);
                      }} 
                      className="text-gray-500 hover:text-gray-700 text-lg"
                    >
                      ✕
                    </button>
                  </div>
                  <ul className="divide-y divide-gray-200">
                    {notifications.length > 0 ? (
                      notifications.map((notif) => (
                        <li
                          key={notif.id}
                          className={`p-3 cursor-pointer hover:bg-gray-50 ${notif.isRead ? 'text-gray-500' : 'font-semibold text-gray-800'}`}
                          onClick={() => {
                            handleNotificationClick(notif);
                            setShowNotifications(false); // Tutup dropdown setelah klik
                          }}
                        >
                          <p className="text-sm">{notif.text}</p>
                          <p className="text-xs text-gray-400 mt-1">{new Date(notif.tanggal).toLocaleString()}</p>
                          {!notif.isRead && (
                            <button
                              onClick={(e) => { 
                                e.stopPropagation(); 
                                markNotificationAsRead(notif.id); 
                              }}
                              className={`text-xs mt-2 hover:underline ${
                                (user?.isAgency && notif.forUserId === 'agency') 
                                  ? 'text-green-500 hover:text-green-700' 
                                  : 'text-blue-500 hover:text-blue-700'
                              }`}
                            >
                              {user?.isAgency && notif.forUserId === 'agency' ? 'Tandai Sudah Dibaca' : 'Tandai Sudah Dibaca'}
                            </button>
                          )}
                        </li>
                      ))
                    ) : (
                      <li className="p-3 text-gray-500 text-center text-sm">No new notifications</li>
                    )}
                  </ul>
                </motion.div>
              )}
            </div>
            <div className="relative">
              <button
                onClick={() => { setShowProfileModal(true); setIsOpen(false); }}
                className="block w-full py-2 text-white rounded-lg text-center hover:bg-gray-700 transition flex items-center justify-center px-4 relative"
              >
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt="Profile" 
                    className="w-5 h-5 rounded-full object-cover"
                  />
                ) : (
                  <svg className="w-5 h-5 text-[#6FD36A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                  </svg>
                )}
              </button>
            </div>
            <div>
              <button
                onClick={handleLogout}
                className="block w-full py-2 bg-[#F6E603] text-[#021526] font-bold rounded-lg text-center hover:bg-[#F6E603]/80 transition shadow"
              >
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </nav>
      

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#0F50A1] to-[#1577B6] p-6 text-white">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Profil Pengguna</h2>
                <button 
                  onClick={() => setShowProfileModal(false)}
                  className="text-white hover:text-gray-200 text-2xl"
                >
                  &times;
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-col items-center mb-6">
                <div className="relative group">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-20 h-20 rounded-full object-cover border-2 border-gray-300"
                    />
                  ) : (
                    <div className="bg-gray-200 border-2 border-dashed rounded-full w-20 h-20 flex items-center justify-center">
                      <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                      </svg>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div 
                      className="cursor-pointer text-white text-xs text-center px-2"
                      onClick={() => !uploadingImage && fileInputRef.current?.click()}
                    >
                      <svg className="w-5 h-5 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      Ganti
                    </div>
                    <input 
                      ref={fileInputRef}
                      type="file" 
                      accept="image/jpeg,image/jpg,image/png" 
                      className="hidden" 
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800">{user?.username || 'N/A'}</h3>
                <span className={`mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                  user?.isAgency ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                }`}>
                  {user?.isAgency ? 'Akun Agency' : 'Akun Pengguna'}
                </span>
                {profileImage && (
                  <button
                    onClick={removeProfileImage}
                    className="mt-2 text-red-500 hover:text-red-700 text-sm"
                  >
                    Hapus Foto
                  </button>
                )}
              </div>
              
              {uploadError && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                  {uploadError}
                </div>
              )}
              
              {uploadingImage && (
                <div className="mb-4 flex items-center justify-center p-3 bg-blue-100 text-blue-700 rounded-lg">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Mengunggah gambar...
                </div>
              )}
              
              <div className="space-y-4">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <svg className="w-5 h-5 text-[#0F50A1] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  <span className="text-gray-600">Email</span>
                </div>
                <p className="ml-8 text-gray-800">{user?.email || 'N/A'}</p>
                
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <svg className="w-5 h-5 text-[#0F50A1] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                  </svg>
                  <span className="text-gray-600">ID Pengguna</span>
                </div>
                <p className="ml-8 text-gray-800">#{user?.id || 'N/A'}</p>
              </div>
              
              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="px-6 py-2 bg-[#0F50A1] text-white rounded-lg hover:bg-[#0F50A1]/90 transition font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Fragment>
  );
}

