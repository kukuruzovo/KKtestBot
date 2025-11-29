
import { UserDB } from "./UserDB"
import { iUserData } from "./userData.interface"
import { Context } from "../bot/context"

import { logger } from "../logger"



export class User {
    _id: number
    data: iUserData
    private constructor(userData: iUserData) {
           this._id = userData._id
           this.data = userData
    }

    static async build( userData: iUserData) {
        const userDB = await UserDB.build()
        const user = await userDB.find(userData._id)
        if (user) {
            return new User(user)
        } else {
            const newUser = await userDB.create(userData)
            return new User(newUser)
        }
    }

    static async buildFromContext(ctx: Context) {
        const userDB = await UserDB.build()
        if (!ctx.from) {
            logger.error({ msg: "Пользователь не найден в контексте!!", ctx })
            throw new Error("Пользователь не найден в контексте!!")
        }
        const user = await userDB.find(ctx.from.id)
        if (user) {
            logger.debug({ msg: "Пользователь найден в базе данных", user })
            return new User(user)
        } else {
            const id = ctx.from.id
            logger.info({ msg: "Новый пользователь", id })
            const newUser : iUserData = await userDB.create({
                _id: id,
                username: ctx.from.username,
                first_name: ctx.from.first_name,
                last_name: ctx.from.last_name,
                language_code: ctx.from.language_code,
                bonus: [],
                completedTests: [],
                dataRegistration: new Date()
            })
            return new User(newUser)
        }
    }

}