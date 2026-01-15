import os from "node:os";
import { readFileSync } from "node:fs";
import { writeFileSync } from "node:fs";

export type Config = {
    dbUrl: string;
    currentUserName?: string;
};

export function readConfig(): Config {
    const configPath = getConfigFilePath();
    const data = readFileSync(configPath, "utf8");
    const config: Config = validateConfig(JSON.parse(data));
    return config;
}

export function setUser(username: string) {
    const currentConfig: Config = readConfig();
    currentConfig.currentUserName = username;
    writeConfig(currentConfig);
}

function validateConfig(rawConfig: any): Config {
    if (typeof rawConfig != "object" || typeof rawConfig === null) {
        throw new Error("Invalid config format");
    }
    if (typeof rawConfig.db_url != "string") {
        throw new Error("dbUrl is not string");
    }
    return {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name,
    };
}
function getConfigFilePath(): string {
    const HOME_PATH = os.homedir();
    return `${HOME_PATH}/.gatorconfig.json`;
}

function writeConfig(config: Config): void {
    const raw = JSON.stringify(
        { db_url: config.dbUrl, current_user_name: config.currentUserName },
        null,
        2,
    );
    const configPath = getConfigFilePath();

    writeFileSync(configPath, raw);
}
