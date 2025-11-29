import { callback } from "../callbacks.dec";
import { iContext } from "../../bot/context";
import { iReport } from "../../interfaces/report.interface";
import { iModule } from "../../interfaces/modul.interface";
import { Test } from "../../tests/tools/test.class";

@callback("startTest")
export class StartTest implements iModule {
    name = 'startTest'
    description = 'Начать тест'
    constructor() {
        console.log("StartTest")
    }
    async handler(ctx: iContext) : Promise<iReport> {
        ctx.msg.deleteCallbackMessage()
        const testId = ctx.callbackData?.testId || ""
        if (!testId) {
            return {
                success: false,
                context: ctx,
                logMessage: ctx.user._id + "_startTest" + '_testNotFound'
            }
        }
        const test = await Test.startTest(testId, ctx)
        return {
            success: true,
            context: ctx,
            logMessage: ctx.user._id + "_startTest"
        }
    }
}

@callback("answer")
export class Answer implements iModule {
    name = 'answer'
    description = 'Ответить на вопрос'
    constructor() {
        console.log("Answer")
    }
    async handler(ctx: iContext) : Promise<iReport> {
        ctx.msg.deleteCallbackMessage()
        await Test.answer(ctx)
        return {
            success: true,
            context: ctx,
            logMessage: ctx.user._id + "_answer"
        }
    }
}
