import { Command } from "../commands.dec";
import { iContext } from "../../bot/context";
import { iModule } from "../../interfaces/modul.interface";
import { iReport } from "../../interfaces/report.interface";
import { Test } from "../../tests/tools/test.class";

@Command("start")
export class StartCommand implements iModule {
    name = 'start'
    description = 'Выбрать тест'
    constructor() {
        console.log("StartCommand")
    }
    async handler(ctx: iContext) : Promise<iReport> {
        
        const testsKeyboard = await Test.getAllTestsInlineKeyboard()

        if (testsKeyboard.length === 0) {
            ctx.msg.sendLM({
                text: 'На данный момент нет доступных тестов',
                files: [
                    './app/command/start/data/Test_Not.jpg'
                ],
            })
        } else {
            ctx.msg.sendLM({
                text: "Выберите, какой тест хотите пройти.",
                files: [
                    './app/command/start/data/D_Test.jpg'
                ],
                keyboard: testsKeyboard
            })
        }

        //console.log(testsInlineKeyboard)



        return {
            success: true,
            context: ctx,
            logMessage: ctx.user._id + "_start"
        }
    }
}