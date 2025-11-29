import mongoose from "mongoose"
import { config } from "../config/config"
import { logger } from "../logger"

const URL = config.DATABASE_URL
export const connection = mongoose.createConnection(URL)

export const awaitConnection = async () => {
    logger.debug("awaitConnection")
    if (!connection.readyState || connection.readyState !== 1) {
        await new Promise<void>((resolve, reject) => {
            connection.once('open', () => resolve())
            connection.once('error', (err) => reject(err))
        })
    }
}

awaitConnection()

