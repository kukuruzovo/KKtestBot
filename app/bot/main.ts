import { Bot } from "grammy"
import { config } from "../config/config"
import { logger } from "../logger"
import type { iContext, Context  } from "./context"
import { hydrate } from "@grammyjs/hydrate"


import { getCallbacks } from "../callbacks/callbacks.dec"
import { getCommands } from "../command/commands.dec"
import { iCommand } from "../command/command.interface"
import { iReport } from "../interfaces/report.interface"
import { iCallback } from "../callbacks/callbacks.interface"
import "../command/commands.coupling"
import "../callbacks/callbacks.coupling"
import { User } from "../User/user" 
import { MyMessage } from "./message/index"
import { CallbackData, iCallbackData } from "../callbacks/data"

export const bot = new Bot<Context>(config.BOT_TOCEN)

logger.info({ msg: "BOT_TOCEN" , BOT_TOCEN: config.BOT_TOCEN })

// bot.use(async (ctx, next) => {
//     await next()
// })

bot.use(hydrate())

console.log(getCommands())

getCommands().forEach((cmd: iCommand) => {
  bot.command(cmd.name, async ctx => {
    executeCommand(ctx, cmd)
  })
})

bot.api.setMyCommands(getCommands().map(cmd => {
    return {
      command: cmd.name,
      description: cmd.description
    }
}))

const executeCommand = async (ctx: Context, command: iCommand) => {
    try {

        const AppContext : iContext = {
            user: await User.buildFromContext(ctx),
            msg: new MyMessage(ctx),
            context: ctx
        }

        const report = await command?.handler(AppContext) as iReport

        /// Обработка репорта
        if (!report.success) {
            logger.error(report.error)
        }
        if (report.logMessage) {
            logger.info(report.logMessage)
        }

    } catch (error) {
        logger.error(error)
    }
}

bot.on("callback_query:data", async (ctx) => {
    //console.log(ctx.callbackQuery)
    const callbackData = ctx.callbackQuery?.data

    if (!callbackData) {
        return
    }
    const callbackDataParsed = CallbackData.getData(callbackData)

    //console.log(callbackDataParsed)
    //console.log(getCallbacks())

    const callback = getCallbacks().find(callback => callback.commandKey === callbackDataParsed.commandKey)
    if (!callback) {
        return
    }
    executeCallback(ctx, callback, callbackDataParsed)
})

const executeCallback = async (ctx: Context, callback: iCallback, callbackDataParsed: iCallbackData) => {
    try {

        const AppContext : iContext = {
            user: await User.buildFromContext(ctx),
            msg: new MyMessage(ctx),
            context: ctx,
            callbackData: callbackDataParsed
        }

        //console.log(AppContext)

        const report = await callback?.handler(AppContext) as iReport

        /// Обработка репорта
        if (!report.success) {
            logger.error(report.error)
        }
        if (report.logMessage) {
            logger.info(report.logMessage)
        }

    } catch (error) {
        logger.error(error)
    }
}








