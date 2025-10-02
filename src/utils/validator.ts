import { z } from 'zod';
import { AppointmentInput } from '../models/appointment';

export const appointmentSchema = z.object({
  insuredId: z.string().length(5),
  scheduleId: z.number().int().positive(),
  centerId: z.number().int().optional(),
  specialtyId: z.number().int().optional(),
  medicId: z.number().int().optional(),
  date: z.string().refine((d) => !Number.isNaN(Date.parse(d)), { message: 'Invalid date' }),
  countryISO: z.enum(['PE', 'CL'])
});

export function validateAppointment(input: unknown): AppointmentInput {
  return appointmentSchema.parse(input) as AppointmentInput;
}
