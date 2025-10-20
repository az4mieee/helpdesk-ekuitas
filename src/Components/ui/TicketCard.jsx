import React from "react";
import { motion } from "framer-motion";

const getStatusBorder = (status) => {
  switch(status) {
    case "Aktif":
      return "border-l-4 border-green-500";
    case "Proses":
      return "border-l-4 border-yellow-500";
    case "Selesai":
      return "border-l-4 border-gray-500";
    case "Terbaru":
      return "border-l-4 border-purple-500";
    default:
      return "border-l-4 border-gray-300";
  }
};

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

export default function TicketCard({ ticket, isAgencyView, onViewDetails, timeAgo }) {
  return (
    <motion.div
      className={`bg-white p-3 rounded-lg shadow-sm cursor-pointer hover:shadow-md transition ${getStatusBorder(ticket.status)}`}
      whileHover={{ scale: 1.02 }}
      onClick={() => onViewDetails(ticket)}
    >
      <p className="font-semibold text-gray-800 truncate">{ticket.title || ticket.judul}</p>
      <p className="text-xs text-gray-500 mt-1 truncate">
        {timeAgo ? timeAgo(ticket.tanggal) : new Date(ticket.tanggal).toLocaleDateString("id-ID")}
      </p>
      <span className={`mt-2 inline-block px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(ticket.status)}`}>
        {ticket.status}
      </span>
    </motion.div>
  );
}