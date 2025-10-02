import { CountryHandler } from './base.handler';
import { log } from '../../utils/logger';
import AWS from 'aws-sdk';

export class CLHandler implements CountryHandler {
  async process(message: any) {
    log('CLHandler processing message', message.requestId);

    const eb = new AWS.EventBridge();
    await eb
      .putEvents({
        Entries: [
          {
            Source: 'appointments.service',
            DetailType: 'appointment.completed',
            Detail: JSON.stringify({ requestId: message.requestId, insuredId: message.insuredId })
          }
        ]
      })
      .promise();
  }
}
