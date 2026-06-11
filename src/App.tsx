import React, { useState, useEffect } from 'react';
import { TicketCard } from './TicketCard';
import { ServiceTicket } from './types';

function App() {
  const [tickets, setTickets] = useState<ServiceTicket[]>([]);

  const fetchTickets = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/tickets');
      const data = await res.json();
      setTickets(data);
    } catch (err) {
      console.error("Failed to load tickets", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleDispatch = async (id: number) => {
    try {
      await fetch(`http://localhost:5000/api/tickets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'En Route' })
      });
      fetchTickets(); // Refresh state from SQLite database
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1>GoMobile Tires — Live Dispatch Board</h1>
      
      </header>

      <div>
        {tickets.map(ticket => (
          <TicketCard key={ticket.id} ticket={ticket} onDispatch={handleDispatch} />
        ))}
      </div>
    </div>
  );
}

export default App;