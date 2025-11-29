import { iContext } from "../bot/context"
import { iReport } from "../interfaces/report.interface"

export interface iCommand {
    commandKey: string
    name: string
    handler(ctx: iContext): Promise<iReport>
    description: string
}