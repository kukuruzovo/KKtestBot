import { iUserTestAttemptData, iUserTestData, iUserTestAttemptAnswerData } from "./testData.interface";
import { Schema } from "mongoose";

const AnswerSchema = new Schema({
  question: { type: Number, required: true },
  answer: { type: Number, required: true }
}, { _id: false })

const AttemptSchema = new Schema({
  date: { type: Date, required: true },
  answers: { type: [AnswerSchema], required: true },
  result: { type: String, required: true }
}, { _id: false })

const testUserDataSchema = new Schema<iUserTestData>({
  _id: { type: Number, required: true },
  attempts: { type: [AttemptSchema], required: true },
  completed: { type: Number, required: true }
})

export default testUserDataSchema