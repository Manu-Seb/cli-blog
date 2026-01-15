import { argv } from "node:process";
import {
    CommandRegistry,
    loginHandler,
    registerCommand,
    registerHandler,
    runCommand,
} from "./command";

async function main() {
    const registry: CommandRegistry = {};
    registerCommand(registry, "login", loginHandler);
    registerCommand(registry, "register", registerHandler);
    if (argv.length == 2) {
        throw new Error("Please provide an argument");
    }
    const cmdName: string = argv[2];
    const args = argv.slice(3);
    await runCommand(registry, cmdName, ...args);
    process.exit(0);
}

main();
