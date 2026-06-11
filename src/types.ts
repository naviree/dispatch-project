export interface ServiceTicket {
  id: number;
  customerName: string;
  address: string;
  tireSize: string;
  status: 'Queued' | 'En Route' | 'Completed';
  distanceMiles: number;
  durationText: string;
}