import { setUser } from "./config";
import { createUser, getUser } from "./lib/db/queries/users";

export type CommandHandler = (
    cmdName: string,
    ...args: string[]
) => Promise<void>;

export type CommandRegistry = {
    [cmdName: string]: CommandHandler;
};

export const loginHandler: CommandHandler = async (
    cmdName: string,
    name: string,
) => {
    if (name == undefined) {
        throw new Error("Could not parse the current user");
    }
    const userData = await getUser(name);
    if (typeof userData == "undefined") {
        throw new Error("User does not exist");
    }
    setUser(name);
    console.log("User has been set");
};

export const registerHandler: CommandHandler = async (
    cmdName: string,
    name: string,
) => {
    if (name == undefined) {
        throw new Error("Could not parse the current user");
    }
    await createUser(name);
    setUser(name);
    console.log("User has been created and set");
};

export function registerCommand(
    registry: CommandRegistry,
    cmdName: string,
    fn: CommandHandler,
) {
    registry[cmdName] = fn;
}

export async function runCommand(
    registry: CommandRegistry,
    cmdName: string,
    ...args: string[]
) {
    const handler = registry[cmdName];
    if (typeof handler == "undefined") {
        throw new Error("The provided command is undefined");
    }
    await handler(cmdName, ...args);
}
