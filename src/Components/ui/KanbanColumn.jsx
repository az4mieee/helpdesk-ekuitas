import React from "react";
import TicketCard from "./TicketCard";

export default function KanbanColumn({ status, tickets, isAgencyView, onViewDetails, timeAgo }) {
  return (
    <div className="flex flex-col bg-gray-100 rounded-lg p-4 min-h-[300px]">
      <h3 className="font-bold text-center border-b pb-2 mb-3">
        {status} ({tickets.length})
      </h3>
      <div className="space-y-3 overflow-y-auto flex-grow">
        {tickets.length > 0 ? (
          tickets.map((ticket) => (
            <TicketCard 
              key={ticket.id} 
              ticket={ticket} 
              isAgencyView={isAgencyView} 
              onViewDetails={onViewDetails} 
              timeAgo={timeAgo}
            />
          ))
        ) : (
          <p className="text-sm text-gray-400 text-center mt-4">Tidak ada tiket</p>
        )}
      </div>
    </div>
  );
}