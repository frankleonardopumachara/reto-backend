import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';
import { validateAppointment } from '../utils/validator';
import { createAppointment, listAppointments } from '../services/appointment.service';
import { log } from '../utils/logger';

export async function postAppointment(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyResultV2> {
  try {
    const body = JSON.parse(event.body || '{}');
    const input = validateAppointment(body);
    const item = await createAppointment(input);
    return { statusCode: 201, body: JSON.stringify(item) };
  } catch (err: any) {
    log('postAppointment error', err);
    return { statusCode: 400, body: JSON.stringify({ error: err.message || 'Invalid request' }) };
  }
}

export async function getAppointments(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyResultV2> {
  try {
    const insuredId = event.pathParameters?.insuredId!;
    const items = await listAppointments(insuredId);
    return { statusCode: 200, body: JSON.stringify(items) };
  } catch (err: any) {
    log('getAppointments error', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal error' }) };
  }
}
