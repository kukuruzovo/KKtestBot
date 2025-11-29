import mongoose from "mongoose"
import { connection, awaitConnection } from "../DB/connect"
import { iUserData } from "./userData.interface"
import userDataSchema from "./userData.schema"
import { logger } from "../logger"

export class UserDB {
    model!: mongoose.Model<iUserData>

    constructor() {
    }

    static async build() {
        await awaitConnection()
        const userDB = new UserDB()
        await userDB.connect()
        return userDB
    }

    private async connect() {
        logger.debug("UserDB connect")
        this.model = connection.model<iUserData>("userData", userDataSchema)
    }

    async create(data: iUserData) {
        logger.debug("UserDB create")
        const user = new this.model(data)
        return await user.save()
    }

    async find(id: number) : Promise<iUserData | null> {
        logger.debug("UserDB find")
        return await this.model.findOne({ _id: id }).exec()
    }

    async update(data: iUserData) {
        logger.debug("UserDB update")
        return await this.model.updateOne({ _id: data._id }, { $set: data }).exec()
    }

    async delete(id: number) {
        logger.debug("UserDB delete")
        return await this.model.deleteOne({ _id: id }).exec()
    }

    async getAll() : Promise<iUserData[]> {
        logger.debug("UserDB getAll")
        return await this.model.find().exec()
    }
}