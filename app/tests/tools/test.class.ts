import { tests } from "../data/tests.coupling";


import { TestUser } from "./testUser.class";
import { getResult } from "./showResult";

import { iContext } from "../../bot/context";
import { Keyboard } from "../../bot/message/message.interface";
import { IServesReport } from "../../interfaces/report.interface";

import { logger } from "../../logger"

import { TestNotFound } from "../data/messages";
import { iTest } from "../data/test.interface";
import { CallbackData } from "../../callbacks/data";


export class Test {
    private constructor() {
        
    }
    
    static async getAllTestsInlineKeyboard() : Promise<Keyboard[]> {
        logger.debug({ msg: "Get all tests inline keyboard" })

        const testsButtons: Keyboard[] = []
        // сортировка тестов по приоритету
        Object.values(tests).sort((a, b) => b.priority - a.priority).forEach(test => {
            testsButtons.push({
                text: test.name,
                callback_data: CallbackData.setData({
                    commandKey: "startTest",
                    testId: test.id
                })
            })
        })
        return testsButtons
    }

    static async startTest(testId: string, ctx: iContext) : Promise<IServesReport> {
        logger.debug({ msg: "Start test", testId, ctx })

        let testData : iTest | undefined
        Object.values(tests).forEach(test => {
            if (test.id === testId) {
                testData = test
            }
        })
        if (!testData) {
            ctx.msg.sendLM(TestNotFound)
            logger.info({ msg: "Test not found", testId })
            return {
                success: true,
            }
        }

        await ctx.msg.sendLM(testData.startMessage)
        const testUser = await TestUser.build(testId, ctx.user._id)
        const attemptIndex = await testUser.start()
        
        await this.openQuestion(ctx, testId, 0, attemptIndex)
        logger.info({ msg: "Test started", testId, userId: ctx.user._id })
        return {
            success: true,
        }
    }

    static async answer(ctx: iContext) {
        logger.debug({ msg: "Answer", ctx })
        
        const testId = ctx.callbackData?.testId !== undefined ? ctx.callbackData.testId : undefined
        const answerIndex = ctx.callbackData?.answerIndex !== undefined ? ctx.callbackData.answerIndex : undefined
        const attemptIndex = ctx.callbackData?.attemptIndex !== undefined ? ctx.callbackData.attemptIndex : undefined
        const questionIndex = ctx.callbackData?.questionIndex !== undefined ? ctx.callbackData.questionIndex : undefined

        if (testId === undefined || answerIndex === undefined || attemptIndex === undefined || questionIndex === undefined) {
            return
        }

        const testUser = await TestUser.build(testId, ctx.user._id)
        await testUser.addAnswer(attemptIndex, questionIndex, answerIndex)

        const testData = this.getTestData(testId)
        if (!testData) {
            return
        }

        if (questionIndex === testData.questions.length - 1) {
            await this.finishTest(ctx, testId, attemptIndex)
            return
        }

        await this.openQuestion(ctx, testId, questionIndex + 1, attemptIndex)
    }

    private static async openQuestion(ctx: iContext, testId: string, questionIndex: number, attemptIndex: number) {
        logger.debug({ msg: "Open question", testId, questionIndex, attemptIndex })

        const testData = this.getTestData(testId)
        if (!testData) {
            return []
        }
        const question = testData.questions[questionIndex]
        const answersButtons = await this.getAnswersButtonInlineKeyboard(testId, questionIndex, attemptIndex)
        const questionMessage = question.message

        ctx.msg.sendLM(
            {
                text: questionMessage.text,
                files: questionMessage.files,
                inlineKeyboard: answersButtons
            }
        )
        
    }

    private static async finishTest(ctx: iContext, testId: string, attemptIndex: number) {
        logger.debug({ msg: "Finish test", testId, attemptIndex })

        const testUser = await TestUser.build(testId, ctx.user._id)
        const testUserAnswers = await testUser.getAnswers(attemptIndex)
        const testData = this.getTestData(testId)
        if (!testData) { return }
        const get_result = getResult(testData, testUserAnswers)
        if (!get_result.success) { return }
        const result = get_result.result
        if (!result) { return }
        if (get_result.id === undefined) { return }
        await testUser.setResult(attemptIndex, get_result.id)


        await ctx.msg.sendLM(result.message)
        await ctx.msg.sendLM(testData.endMessage)
        
    }

    /// утилиты 

    private static getTestData(testId: string) {
        logger.debug({ msg: "Get test data", testId })

        let testData : iTest | undefined
        Object.values(tests).forEach(test => {
            if (test.id === testId) {
                testData = test
            }
        })
        return testData    
    }
    private static async getAnswersButtonInlineKeyboard(testId: string, questionIndex: number, attemptIndex: number) {
        logger.debug({ msg: "Get answers button inline keyboard", testId, questionIndex, attemptIndex })
        
        const testData = this.getTestData(testId)
        if (!testData) {
            return []
        }
        const answersButtons: Keyboard[] = []
        testData.questions[questionIndex].answers.forEach(answer => {
            const answerIndex = testData.questions[questionIndex].answers.indexOf(answer)
            answersButtons.push({
                text: answer.answer,
                callback_data: CallbackData.setData({
                    commandKey: "answer",
                    testId: testId,
                    attemptIndex: attemptIndex,
                    questionIndex: questionIndex,
                    answerIndex: answerIndex
                })
            })
        })
        return answersButtons
    }

}

