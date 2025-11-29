

export interface iUserTestData {
    _id: number
    attempts: Array<iUserTestAttemptData>
    completed: number
    gift: boolean
}

export interface iUserTestAttemptData {
    date: Date
    answers: Array<iUserTestAttemptAnswerData>
    result?: string
}

export interface iUserTestAttemptAnswerData {
    question: number
    answer: number
}