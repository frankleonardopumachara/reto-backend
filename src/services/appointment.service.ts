import { v4 as uuidv4 } from 'uuid';
import { AppointmentInput, AppointmentItem } from '../models/appointment';
import { putAppointment, getAppointmentsByInsured, updateAppointmentStatus } from '../repositories/dynamo.repository';
import { publishAppointmentMessage } from '../repositories/sns.repository';

export async function createAppointment(input: AppointmentInput): Promise<AppointmentItem> {
  const requestId = uuidv4();
  const createdAt = new Date().toISOString();
  const sk = `${createdAt}#${requestId}`;
  const item: AppointmentItem = { ...input, requestId, sk, status: 'pending', createdAt };
  await putAppointment(item);

  // publish to SNS
  await publishAppointmentMessage(item, input.countryISO, requestId);
  return item;
}

export async function listAppointments(insuredId: string) {
  return await getAppointmentsByInsured(insuredId);
}

export async function markAppointmentCompleted(requestId: string, insuredId: string, sk: string) {
  await updateAppointmentStatus(requestId, insuredId, sk, 'completed');
}
