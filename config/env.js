import { config } from 'dotenv';

// Load environment file based on NODE_ENV
config({
  path: `.env.${process.env.NODE_ENV || 'development'}.local`,
});

export const { PORT, NODE_ENV } = process.env;
