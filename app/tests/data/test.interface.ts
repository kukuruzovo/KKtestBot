import { iBonusUser } from "../../interfaces/Bonus.interface";
import { iMessage } from "../../bot/message/message.interface";
import { NonEmptyArray } from "../../interfaces/NonEmptyArray";

// тест
export interface iTest {
    id: string
    priority: number
    public: boolean
    name: string
    startMessage: iMessage
    questions: NonEmptyArray<iQuestion>
    results: NonEmptyArray<iResult>
    endMessage: iMessage
    bonus?: Array<iBonusUser>
}

// вопрос
export interface iQuestion {
    message: iMessage
    answers: NonEmptyArray<iAnswer>
}

// ответ
export interface iAnswer {
    answer: string
    isCorrect?: boolean
    points?: NonEmptyArray<iPoints>
    addTags?: Array<iTag>
    removeTags?: Array<iTag>
}

// балл за ответ
export interface iPoints {
    quantity: number
    name: string
}

// результат
export interface iResult {
    id: string
    message: iMessage
    points?: NonEmptyArray<iPoints>
    tags?: Array<iTag>
}

// тег
export interface iTag {
    name: string
}


