import React from "react";
import { NewTicketData } from "./types";
import { useState } from "react";

interface AddTicketCardProps {
    onSubmit: (data: NewTicketData) => void;
}

export const AddTicketCard: React.FC<AddTicketCardProps> = ({ onSubmit }) => {
    const [form, setForm] = useState<NewTicketData>({
        customerName: '',
        address: '',
        tireSize: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(form);
        setForm({ customerName: '', address: '', tireSize: '' });
    };

    return (
        <form onSubmit={handleSubmit} style={{
            border: '1px solid #ccc',
            padding: '20px',
            marginBottom: '20px',
            borderRadius: '8px',
            backgroundColor: '#f9f9f9'
        }}>
            <h3 style={{ marginTop: 0 }}>Add New Service Ticket</h3>
            <div style={{ marginBottom: '10px' }}>
                <label>Customer Name: </label>
                <input
                    type="text"
                    name="customerName"
                    value={form.customerName}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label>Address: </label>
                <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                />
            </div>
            <div style={{ marginBottom: '15px' }}>
                <label>Tire Size: </label>
                <input
                    type="text"
                    name="tireSize"
                    value={form.tireSize}
                    onChange={handleChange}
                    required
                    placeholder="e.g. 225/45R17"
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                />
            </div>
            <button
                type="submit"
                style={{
                    padding: '10px 15px',
                    cursor: 'pointer',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontWeight: 'bold'
                }}
            >
                Create Ticket
            </button>
        </form>
    );
};
