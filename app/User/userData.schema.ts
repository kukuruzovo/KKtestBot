import { iUserData } from "./userData.interface";
import { Schema } from "mongoose";

// Подсхема для points и completedTests
const NamedQuantitySchema = new Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true }
}, { _id: false }) // _id: false чтобы не создавать вложенный _id для массивов простых объектов

const userDataSchema = new Schema<iUserData>({
  _id: { type: Number, required: true },
  username: { type: String },
  first_name: { type: String },
  last_name: { type: String },
  language_code: { type: String },
  bonus: { type: [NamedQuantitySchema], default: [] },
  completedTests: { type: [NamedQuantitySchema], default: [] },
  dataRegistration: { type: Date, required: true }
})

export default userDataSchema




    
