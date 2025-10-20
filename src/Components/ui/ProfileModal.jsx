import React from 'react';

export default function ProfileModal({ user, isOpen, onClose }) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6 relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Profil</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            &times;
          </button>
        </div>
        
        <div className="flex flex-col items-center mb-4">
          <div className="bg-gray-200 border-2 border-dashed rounded-full w-16 h-16 flex items-center justify-center mb-2">
            <span className="text-gray-500 text-xl">👤</span>
          </div>
          <h3 className="text-lg font-bold text-gray-800">{user.username}</h3>
          <p className={`mt-1 px-2 py-1 rounded-full text-xs font-medium ${
            user.isAgency ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
          }`}>
            {user.isAgency ? 'Agency' : 'User'}
          </p>
        </div>
        
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-600">Nama</p>
            <p className="text-gray-800">{user.username}</p>
          </div>
          
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="text-gray-800">{user.email || '-'}</p>
          </div>
          
          <div>
            <p className="text-sm text-gray-600">ID</p>
            <p className="text-gray-800">#{user.id || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}