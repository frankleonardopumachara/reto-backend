import { SQSEvent } from 'aws-lambda';
import { log } from '../../utils/logger';
import { PEHandler } from '../../services/country-handlers/pe.handler';

const handler = new PEHandler();

export async function main(event: SQSEvent) {
  for (const r of event.Records) {
    const body = JSON.parse(r.body);
    // If message from SNS via SQS subscription, the raw message is in body.Message
    const message = body.Message ? JSON.parse(body.Message) : body;
    try {
      await handler.process(message);
    } catch (err) {
      log('PE handler error', err);
      throw err; // let SQS retry / DLQ
    }
  }
}
