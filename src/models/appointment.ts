export type CountryISO = 'PE' | 'CL';

export interface AppointmentInput {
  insuredId: string; // exactly 5 chars
  scheduleId: number;
  centerId?: number;
  specialtyId?: number;
  medicId?: number;
  date: string; // ISO
  countryISO: CountryISO;
}

export interface AppointmentItem extends AppointmentInput {
  requestId: string;
  sk: string; // createdAt#requestId
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
  updatedAt?: string;
}
