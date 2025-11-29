
import { config } from "./config/config"
import { pino } from 'pino'

export const logger = pino({
    level: config.LOG_LEVEL,
    transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,          // раскрашивание уровней логов
      levelFirst: true,        // уровень лога перед сообщением
      translateTime: 'HH:MM:ss', // формат времени
      ignore: 'pid,hostname',  // скрыть лишние поля
    },
  },
})

export type Logger = typeof logger




