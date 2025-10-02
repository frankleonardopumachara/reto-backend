import { APIGatewayProxyEventV2, APIGatewayProxyResultV2, SQSEvent } from 'aws-lambda';
import { postAppointment, getAppointments } from '../../controllers/appointment.controller';
import { log } from '../../utils/logger';

export async function main(event: any) {
  // Distinguish between http events and SQS events (confirmations)
  if (event.requestContext && event.requestContext.http) {
    // HTTP API
    const http = event as APIGatewayProxyEventV2;
    if (http.requestContext.http.method === 'POST') return postAppointment(http);
    if (http.requestContext.http.method === 'GET') return getAppointments(http);
  }

  // If it's an SQS event (confirmations)
  if (event.Records) {
    const records = event.Records as any[];
    for (const r of records) {
      try {
        const body = JSON.parse(r.body);
        // EventBridge forwarded messages are in body.detail if raw delivery not used
        const detail = body.detail || JSON.parse(body.Message || '{}');
        // We expect detail to have requestId, insuredId
        log('Processing confirmation in appointment handler', detail);
        // Update DynamoDB accordingly: here we expect sk to be passed in message
        // For demo, we simply log. Real implementation should call markAppointmentCompleted
      } catch (err) {
        log('Error processing confirmation record', err);
      }
    }
  }

  return { statusCode: 200, body: JSON.stringify({ ok: true }) };
}
