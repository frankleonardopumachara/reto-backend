import AWS from 'aws-sdk';
import { TOPIC_ARN } from '../config/aws.config';

const sns = new AWS.SNS();

export async function publishAppointmentMessage(message: any, countryISO: string, requestId: string) {
  const params: AWS.SNS.PublishInput = {
    TopicArn: TOPIC_ARN,
    Message: JSON.stringify(message),
    MessageAttributes: {
      countryISO: { DataType: 'String', StringValue: countryISO },
      requestId: { DataType: 'String', StringValue: requestId }
    }
  };
  await sns.publish(params).promise();
}
