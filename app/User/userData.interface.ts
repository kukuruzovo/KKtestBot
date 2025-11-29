import { iBonus } from "../interfaces/Bonus.interface"

export interface iUserData {
    _id: number
    username?: string

    first_name?: string
    last_name?: string
    
    language_code?: string
    bonus: Array<iBonus>
    completedTests: Array<iCompletedTests>

    dataRegistration: Date
}

export interface iCompletedTests {
    name: string
    quantity: number
}


export interface iUserDB {
    _id: number
    username?: string
}


