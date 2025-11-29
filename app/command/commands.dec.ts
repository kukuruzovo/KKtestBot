import type { iCommand } from "./command.interface";

const commands: Array<iCommand> = []

export function Command(commandKey: string): ClassDecorator {
  return function (target: Function) {
    const instance = new (target as any)()
    const command: iCommand = {
      commandKey,
      name: instance.name,
      handler: instance.handler,
      description: instance.description || ""
    }
    commands.push(command)
  }
}

export const getCommands = () => commands



