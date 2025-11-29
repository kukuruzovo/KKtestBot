export interface iBonus {
    id: string
    name: string
    description: string
}

export interface iBonusUser {
    _id: number
    bonus: iBonus    
}

