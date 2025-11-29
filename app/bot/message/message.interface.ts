import { CallbackDataString } from "../../callbacks/data";

export interface iMessage {
      text: string
      files?: Array<string>
      keyboard?: Array<Keyboard> 
      inlineKeyboard?: Array<Keyboard>
}

export interface Keyboard {
    text: string
    callback_data: CallbackDataString
}

