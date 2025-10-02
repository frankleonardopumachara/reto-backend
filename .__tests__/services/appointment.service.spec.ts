import { createAppointment } from '../src/services/appointment.service';
import * as dynamo from '../src/repositories/dynamo.repository';
import * as sns from '../src/repositories/sns.repository';

jest.mock('../src/repositories/dynamo.repository');
jest.mock('../src/repositories/sns.repository');

describe('createAppointment', () => {
  it('creates item and publishes sns', async () => {
    const input = {
      insuredId: '00001',
      scheduleId: 1,
      date: new Date().toISOString(),
      countryISO: 'PE'
    } as any;

    (dynamo.putAppointment as jest.Mock).mockResolvedValue(undefined);
    (sns.publishAppointmentMessage as jest.Mock).mockResolvedValue(undefined);

    const item = await createAppointment(input);
    expect(item.insuredId).toBe('00001');
    expect(dynamo.putAppointment).toHaveBeenCalled();
    expect(sns.publishAppointmentMessage).toHaveBeenCalled();
  });
});
