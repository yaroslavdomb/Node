import pino from "pino";
import envConfig from "../config/env.config.js";

const fileTargetArr: pino.TransportTargetOptions[] = [
  {
    target: "pino-roll",
    options: {
      file: `./logs/${envConfig.FILE_LOG_PREFIX}`,
      size: envConfig.FILE_LOG_SIZE,
      dateFormat: `${envConfig.FILE_LOG_DATA_NAMING_FORMAT}`,
      frequency: "daily",
      mkdir: true,
      extension: ".log",
      limit: { count: envConfig.FILE_LOG_MAX_NUMBER }
    }
  }
];

const consoleTargetArr: pino.TransportTargetOptions[] = [
  {
    target: "pino-pretty",
    options: {
      colorize: true,
      translateTime: "SYS:dd-mm-yyyy HH:MM:ss",
      ignore: "pid,hostname"
    }
  }
];

const additionalTargetArr: pino.TransportTargetOptions[] = envConfig.FILE_LOG_ENABLED ? fileTargetArr : [];

const outputTargets: pino.TransportTargetOptions[] =
  envConfig.ENV_TYPE === "cloud"
    ? [...consoleTargetArr, ...fileTargetArr]
    : [...consoleTargetArr, ...additionalTargetArr];

export const logger = pino({
  level: envConfig.LOG_LEVEL || "info",
  transport: {
    targets: outputTargets
  }
});
