import mongoose from "mongoose"
import { iUserTestData } from "./testData.interface"
import { logger } from "../logger"
import { connection, awaitConnection } from "../DB/connect"
import testUserDataSchema from "./testUserData.schema"

export class TestDB {
    testId: string
    model!: mongoose.Model<iUserTestData>

    constructor( testId: string ) {
        this.testId = testId
    }

    static async build( testId: string ) {
        logger.debug(`TestDB: ${testId} build`)
        await awaitConnection()
        const testDB = new TestDB(testId)
        testDB.connect()
        return testDB
    }

    private async connect() {
        const name = this.testId
        logger.debug(`TestDB: ${this.testId} connect`)
        if (connection.modelNames().includes(name)) {
            this.model = connection.model<iUserTestData>(name)
        } else {
            this.model = connection.model<iUserTestData>(name, testUserDataSchema)
        }
    }

    async create( data: iUserTestData ) : Promise<iUserTestData> {
        logger.debug(`TestDB: ${this.testId} create ${data._id}`)
        const user = new this.model(data)
        return await user.save()
    }

    async find( id: number ) : Promise<iUserTestData | null> {
        logger.debug(`TestDB: ${this.testId} find ${id}`)
        return await this.model.findOne({ _id: id })
    }

    async update( data: iUserTestData ) : Promise<iUserTestData> {
        logger.debug(`TestDB: ${this.testId} update ${data._id}`)
        await this.model.updateOne({ _id: data._id }, data)
        return data
    }

    async delete( id: number ) {
        logger.debug(`TestDB: ${this.testId} delete ${id}`)
        return await this.model.deleteOne({ _id: id })
    }

    async getAll() {
        logger.debug(`TestDB: ${this.testId} getAll`)
        return await this.model.find()
    }


}