import { iContext } from "../bot/context"

export interface iCallback {
    callbackKey: string
    name: string
    handler(ctx: iContext): void
    description?: string
}