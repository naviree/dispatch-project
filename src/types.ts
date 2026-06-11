export interface ServiceTicket {
  id: number;
  customerName: string;
  address: string;
  tireSize: string;
  status: 'Queued' | 'En Route' | 'Completed';
  distanceMiles: number;
  durationText: string;
}

export interface NewTicketData {
  customerName: string;
  address: string;
  tireSize: string;
}

export interface EditTicketData {
  customerName: string;
  address: string;
  tireSize: string;
  status: 'Queued' | 'En Route' | 'Completed';
}
