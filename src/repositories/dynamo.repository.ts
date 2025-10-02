import AWS from 'aws-sdk';
import { TABLE_NAME } from '../config/aws.config';
import { AppointmentItem } from '../models/appointment';

const ddb = new AWS.DynamoDB.DocumentClient();

export async function putAppointment(item: AppointmentItem) {
  await ddb
    .put({ TableName: TABLE_NAME, Item: item, ConditionExpression: 'attribute_not_exists(requestId)' })
    .promise();
}

export async function getAppointmentsByInsured(insuredId: string) {
  const res = await ddb
    .query({ TableName: TABLE_NAME, KeyConditionExpression: 'insuredId = :id', ExpressionAttributeValues: { ':id': insuredId } })
    .promise();
  return res.Items as AppointmentItem[];
}

export async function updateAppointmentStatus(requestId: string, insuredId: string, sk: string, status: string) {
  await ddb
    .update({
      TableName: TABLE_NAME,
      Key: { insuredId, sk },
      UpdateExpression: 'SET #s = :s, updatedAt = :u',
      ExpressionAttributeNames: { '#s': 'status' },
      ExpressionAttributeValues: { ':s': status, ':u': new Date().toISOString() }
    })
    .promise();
}
