import React from 'react';
import { ServiceTicket } from './types';

interface TicketCardProps {
  ticket: ServiceTicket;
  onUpdateStatus: (id: number, status: string) => void;
  onDelete: (id: number) => void;
}

export const TicketCard: React.FC<TicketCardProps> = ({ ticket, onUpdateStatus, onDelete }) => {
  const getStatusColor = () => {
    if (ticket.status === 'Queued') {
      return 'green';
    }
    if (ticket.status === 'En Route') {
      return 'orange';
    }
    return 'red';
  };
  return (
    <>
      <div style={{
        backgroundColor: getStatusColor(),
        padding: '15px',
        margin: '10px 0',
        borderRadius: '8px',
        border: '1px solid #ccc',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h3>{ticket.customerName}</h3>
        <p><strong>Address:</strong> {ticket.address}</p>
        <p><strong>Tire Specs:</strong> {ticket.tireSize}</p>
        <p><strong>Google Maps Metrics:</strong> {ticket.distanceMiles} miles ({ticket.durationText})</p>
        <p><strong>Current Status:</strong> {ticket.status}</p>



        {ticket.status === 'Queued' && (
          <>
            <button
              onClick={() => onUpdateStatus(ticket.id, 'En Route')}
              style={{ padding: '8px 12px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              Dispatch Mobile Van
            </button>
            <button
              onClick={() => onDelete(ticket.id)}
              style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              Delete Ticket
            </button>
          </>
        )}
        {ticket.status === 'En Route' && (
          <>
            <button
              onClick={() => onUpdateStatus(ticket.id, 'Completed')}
              style={{ padding: '8px 12px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              Mark as Completed
            </button>
            <button
              onClick={() => onDelete(ticket.id)}
              style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              Delete Ticket
            </button>
          </>
        )}
        {ticket.status === 'Completed' && (
          <>
            <button
              onClick={() => onDelete(ticket.id)}
              style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              Delete Ticket
            </button>
          </>
        )}
      </div>
    </>
  );
};