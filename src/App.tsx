import React, { useState, useEffect } from 'react';
import { TicketCard } from './TicketCard';
import { ServiceTicket } from './types';
import { AddTicketCard } from './addTicketCard';

function App() {
  const [tickets, setTickets] = useState<ServiceTicket[]>([]);
  const [newTicket, setNewTicket] = useState({
    customerName: '',
    address: '',
    tireSize: '',
  });

  const fetchTickets = async () => {
    try {
      const res = await fetch('http://localhost:5001/api/tickets');
      const data = await res.json();
      setTickets(data);
    } catch (err) {
      console.error("Failed to load tickets", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleUpdateStatus = async (id: number, newStatus: string) => {
    try {
      await fetch(`http://localhost:5001/api/tickets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      fetchTickets(); // Refresh state from SQLite database
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await fetch(`http://localhost:5001/api/tickets/${id}`, {
        method: 'DELETE',
      });
      fetchTickets(); // Refresh state from SQLite database
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleCreateTicket = async (data: { customerName: string; address: string; tireSize: string }) => {
    try {
      await fetch('http://localhost:5001/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      fetchTickets(); // Refresh state from SQLite database
    } catch (err) {
      console.error("Create failed", err);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1>GoMobile Tires — Live Dispatch Board</h1>

      </header>
      <AddTicketCard onSubmit={handleCreateTicket} />
      <div style={{ marginTop: '20px' }}>
        {tickets.map(ticket => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            onUpdateStatus={handleUpdateStatus}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;