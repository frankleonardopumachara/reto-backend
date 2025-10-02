import { CountryHandler } from './base.handler';
import { log } from '../../utils/logger';
import AWS from 'aws-sdk';

export class PEHandler implements CountryHandler {
  async process(message: any) {
    // Aquí simulas la persistencia en RDS: en este reto no usamos RDS.
    log('PEHandler processing message', message.requestId);

    // Emitir evento de completion a EventBridge (source appointments.service)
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
