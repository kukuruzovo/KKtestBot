import { iCallback } from "./callbacks.interface";

const callbacks: Array<iCallback> = []

export function callback(commandKey: string): ClassDecorator {
    return function (target: Function) {
        const instance = new (target as any)()
        const callback: iCallback = {
            commandKey,
            name: instance.name,
            handler: instance.handler,
            description: instance.description || ""
        }
        callbacks.push(callback)
    }
}


export const getCallbacks = () => callbacks


