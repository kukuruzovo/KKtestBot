import type { Context as DefaultContext, SessionFlavor } from 'grammy'  
import type { Logger } from '../logger'
import type { iConfig } from '../config/config.interface'
import type { FormattedString } from "@grammyjs/parse-mode";
import type { HydrateFlavor } from '@grammyjs/hydrate'
import type { AutoChatActionFlavor } from '@grammyjs/auto-chat-action'
import type { MenuFlavor } from '@grammyjs/menu'
import { User } from '../User/user'
import { MyMessage } from './message'
import { iCallbackData } from '../callbacks/data'
export interface SessionData {
  // field?: string;
}


export interface iContext {
    user: User
    msg: MyMessage
    context: Context
    callbackData?: iCallbackData
}

export type Context = 
HydrateFlavor<
    FormattedString &
    AutoChatActionFlavor &
    MenuFlavor &
    DefaultContext & 
    SessionFlavor<SessionData>
>
