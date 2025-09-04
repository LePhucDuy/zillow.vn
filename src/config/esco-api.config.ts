import { registerAs } from '@nestjs/config';

export default registerAs('escoApi', () => ({
  endpoint: process.env.ESCO_API_ENDPOINT,
  apiKey: process.env.ESCO_API_KEY,
}));
