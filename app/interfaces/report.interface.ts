import { iContext } from "../bot/context"

export interface iReport {
    success: boolean
    context: iContext
    logMessage?: string
    data?: any
    error?: any
}

export interface IServesReport {
    success: boolean
    logMessage?: string
    data?: any
    error?: any
}
