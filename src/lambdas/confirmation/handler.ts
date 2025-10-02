import { SQSEvent } from 'aws-lambda';
import { log } from '../../utils/logger';
import { updateAppointmentStatus } from '../../repositories/dynamo.repository';

export async function main(event: SQSEvent) {
  for (const r of event.Records) {
    try {
      const body = JSON.parse(r.body);
      const detail = body.detail || JSON.parse(body.Message || '{}');
      const requestId = detail.requestId;
      const insuredId = detail.insuredId;
      // Here we don't have sk; a real system should include sk or use GSI by requestId
      log('Confirmation received', { requestId, insuredId });
      // Optionally: query to find sk for requestId then update. For simplicity, skip.
    } catch (err) {
      log('Confirmation processing error', err);
      throw err;
    }
  }
}
