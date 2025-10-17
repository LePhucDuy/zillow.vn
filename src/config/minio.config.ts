import { registerAs } from '@nestjs/config';
import { config as dotenvConfig } from 'dotenv';

dotenvConfig({
  path: '.env',
});

const config = {
  endPoint: process.env.MINIO_ENDPOINT || 'localhost',
  port: process.env.MINIO_PORT ? parseInt(process.env.MINIO_PORT, 10) : 9000,
  useSSL: process.env.MINIO_USE_SSL === 'true',
  accessKey: process.env.MINIO_ACCESS_KEY,
  secretKey: process.env.MINIO_SECRET_KEY,
};

export default registerAs('minio', () => config);

// export const MINIO_POLICIES = {
//   Version: '2012-10-17',
//   Statement: [
//     {
//       Effect: 'Allow',
//       Principal: '*',
//       Action: [
//         's3:GetBucketLocation',
//         's3:ListBucket',
//         's3:ListBucketMultipartUploads',
//       ],
//       Resource: ['arn:aws:s3:::zillowvn', 'arn:aws:s3:::pzillowvn'],
//     },
//     {
//       Effect: 'Allow',
//       Principal: '*',
//       Action: ['s3:GetObject'],
//       Resource: ['arn:aws:s3:::zillowvn/*', 'arn:aws:s3:::pzillowvn/*'],
//     },
//     {
//       Effect: 'Deny',
//       Principal: '*',
//       Action: ['s3:GetObject'],
//       Resource: [
//         'arn:aws:s3:::zillowvn/brokers/*',
//         'arn:aws:s3:::pzillowvn/brokers/*',
//       ],
//     },
//   ],
// };

export const buildBucketPolicy = (bucketName: string) => ({
  Version: '2012-10-17',
  Statement: [
    {
      Effect: 'Allow',
      Principal: '*',
      Action: [
        's3:GetBucketLocation',
        's3:ListBucket',
        's3:ListBucketMultipartUploads',
      ],
      Resource: [`arn:aws:s3:::${bucketName}`],
    },
    {
      Effect: 'Allow',
      Principal: '*',
      Action: ['s3:GetObject'],
      Resource: [`arn:aws:s3:::${bucketName}/*`],
    },
    {
      Effect: 'Deny',
      Principal: '*',
      Action: ['s3:GetObject'],
      Resource: [`arn:aws:s3:::${bucketName}/brokers/*`],
    },
  ],
});
