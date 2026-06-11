import React from "react";
import { EditTicketData } from "./types";
import { useState } from "react";

interface EditTicketCardProps {
    ticketId: number;
    initialData: EditTicketData;
    onSubmit: (id: number, data: EditTicketData) => void;
    onCancel: () => void;
}

export const EditTicketCard: React.FC<EditTicketCardProps> = {(onSubmit)} => {
    const [edit, setEdit] = useState<EditTicketData>({
        customerName: '',
        address: '',
        tireSize: '',
        status: 'Queued' | 'En Route' | 'Completed';
    })
}
