
import { TestDB } from "../TestDB";
import { iUserTestData } from "../testData.interface";
import { iUserTestAttemptData } from "../testData.interface";


export class TestUser {
    private testUserData: iUserTestData
    testId: string
    userId: number
    testUserDB: TestDB
    private constructor(testId: string, userId: number, testUserData: iUserTestData, testUserDB: TestDB) {
        this.testId = testId
        this.userId = userId
        this.testUserData = testUserData
        this.testUserDB = testUserDB
    }

    static async build(testId: string, userId: number) {
        const testUserDB = await TestDB.build(testId)  
        let testUserData = await testUserDB.find(userId)
        if (!testUserData) {
            testUserData = await testUserDB.create({
                _id: userId,
                attempts: [],
                completed: 0,
                gift: false
            })
        }
        return new TestUser(testId, userId, testUserData, testUserDB)
    }

    // начать попытку и вернуть индекс попытки
    async start() {
        const attempt: iUserTestAttemptData = {
            date: new Date(),
            answers: [],
            result: "0"
        }   
        this.testUserData.attempts.push(attempt)
        await this.update()
        return this.testUserData.attempts.length - 1
    }

    // получить список ответов пользователя
    async getAnswers(attemptNumber: number) : Promise<iUserTestAttemptData> {
        return this.testUserData.attempts[attemptNumber]
    }

    // Записать результат попытки
    async setResult(attemptNumber: number, result: string) {
        this.testUserData.attempts[attemptNumber].result = result
        this.testUserData.completed++
        await this.update()
    }

    async addAnswer(attemptNumber: number, questionNumber: number, answerNumber: number) {
        this.testUserData.attempts[attemptNumber].answers[questionNumber] = {
            question: questionNumber,
            answer: answerNumber
        }
        await this.update()
    }

    async update() {
        await this.testUserDB.update(this.testUserData)
    }



}