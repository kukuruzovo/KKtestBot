import { Context } from "../context"
import { iMessage } from "./message.interface"
import { InputFile } from "grammy"
import type { InputMediaPhoto, InputMediaVideo, InputMediaDocument } from "grammy/types"
import { Keyboard, InlineKeyboard } from "grammy"

type iFile = {
    URL: string | InputFile,
    fileType: "photo" | "video" | "document"
}

// fileProcessing — различает локальный путь и ссылку:
function fileProcessing(file: string): iFile {
    let URL: string | InputFile = /^https?:/.test(file) ? file : new InputFile(file)
    let fileType: "photo" | "video" | "document"
    if (file.endsWith(".jpg") || file.endsWith(".jpeg") || file.endsWith(".png") || file.endsWith(".gif")) {
        fileType = "photo"
    } else if (file.endsWith(".mp4") || file.endsWith(".avi") || file.endsWith(".mov")) {
        fileType = "video"
    } else {
        fileType = "document"
    }
    return { URL, fileType }
}

export class MyMessage {
    ctx: Context
    constructor(ctx: Context) {
        this.ctx = ctx
    }

    deleteCallbackMessage = async (message_id?: number,  chatId?: number) => {
        // Определяем message_id, если не передан
        if (!message_id) {
            if (this.ctx.update.message) {
                message_id = this.ctx.update.message.message_id;
                chatId = this.ctx.update.message.chat.id;
            } else if (this.ctx.update?.callback_query?.message) {
                message_id = this.ctx.update.callback_query.message.message_id;
                chatId = this.ctx.update.callback_query.message.chat.id;
            } else {
                return; // Не найдено сообщения для удаления
            }
        }

        if (!chatId) {
            if (this.ctx.update.message) {
                chatId = this.ctx.update.message.chat.id;
            } else if (this.ctx.update?.callback_query?.message) {
                chatId = this.ctx.update.callback_query.message.chat.id;
            } else if (this.ctx.chat) {
                chatId = this.ctx.chat.id;
            } else {
                return; // Нет chatId — не можем удалить
            }
        }

        try {
            await this.ctx.api.deleteMessage(chatId, message_id);
        } catch(e) {
            console.error(e);
        }
    }
    sendLM = async (message: iMessage) => {
        const chatId = this.ctx.chat?.id
        let files: iFile[] = []
        if (message?.files?.length) files = message.files.map(file => fileProcessing(file))

        // Фото и видео — массив для sendMediaGroup
        const mediaItems: (InputMediaPhoto | InputMediaVideo)[] = files
            .filter(file => file.fileType === "photo" || file.fileType === "video")
            .map(file => {
                if (file.fileType === "photo") {
                    return { 
                        type: "photo", // обязательно!
                        media: file.URL, // строка-ссылка или InputFile
                        caption: message?.text 
                    } as InputMediaPhoto
                } else if (file.fileType === "video") {
                    return { 
                        type: "video", 
                        media: file.URL, 
                        caption: message?.text 
                    } as InputMediaVideo
                }
            }).filter((m): m is InputMediaPhoto | InputMediaVideo => Boolean(m))

        let elements: Keyboard | InlineKeyboard | any


        //console.log(message)
        // Кнопки
        if (message?.keyboard?.length) {
            const ikb = new InlineKeyboard();

            message.keyboard.forEach(key => {
                // одна кнопка в строке
                ikb.text(key.text, key.callback_data).row();
            });

            elements = ikb;
        }
    
        if (message?.inlineKeyboard?.length) {
            elements = new InlineKeyboard();
            message.inlineKeyboard.forEach(key => {
                elements.text(key.text, key.callback_data);
            });
        }
        
        // Отправка группы фото/видео
        if (mediaItems.length > 1 && chatId) {
            await this.ctx.api.sendMediaGroup(chatId, mediaItems)
        }

        // отправка фото/видео
        if (mediaItems.length === 1 && chatId) {
            await this.ctx.api.sendPhoto(chatId, mediaItems[0].media, { parse_mode: "HTML", caption: message?.text || "", reply_markup: elements })
        }

        // Документы — каждый отдельно
        for (const file of files.filter(f => f.fileType === "document")) {
            if (chatId) {
                if (elements) { 
                    await this.ctx.api.sendDocument(chatId, file.URL, { parse_mode: "HTML", caption: message?.text || "", reply_markup: elements })
                } else {
                    await this.ctx.api.sendDocument(chatId, file.URL, { parse_mode: "HTML", caption: message?.text || "" })
                }
            }
        }

        // Только текст
        if (!files.length && message?.text && chatId) {
            if (elements) { 
                await this.ctx.api.sendMessage(chatId, message.text, { parse_mode: "HTML", reply_markup: elements })
            } else {
                await this.ctx.api.sendMessage(chatId, message.text, { parse_mode: "HTML" })
            }
        }
    }
}
