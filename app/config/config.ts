import dotenv from 'dotenv'
import type { iConfig } from "./config.interface";


dotenv.config()

try {
  const result = dotenv.config()
  if (result.error) {
    console.log('No .env file found')
  }
} catch (err) {
  console.log('Error loading .env', err)
}

export const config: iConfig = {
  BOT_TOCEN: process.env.TOCEN!,
  STAT_BOT_TOCEN: process.env.STAT_TOCEN!,
  DATABASE_URL: process.env.DB_URL!,
  LOG_LEVEL: (process.env.LOG_LEVEL as 'info' | 'debug') || 'info',
  MODE_ENV: (process.env.MODE_ENV as 'development' | 'production') || 'development'
}

