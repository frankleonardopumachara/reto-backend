import { SQSEvent } from 'aws-lambda';
import { CLHandler } from '../../services/country-handlers/cl.handler';
import { log } from '../../utils/logger';

const handler = new CLHandler();

export async function main(event: SQSEvent) {
  for (const r of event.Records) {
    const body = JSON.parse(r.body);
    const message = body.Message ? JSON.parse(body.Message) : body;
    try {
      await handler.process(message);
    } catch (err) {
      log('CL handler error', err);
      throw err;
    }
  }
}
