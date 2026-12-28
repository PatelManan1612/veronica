export interface Logger {
  info(event: string, details?: Record<string, unknown>): void;
  error(event: string, details?: Record<string, unknown>): void;
}

export const logger: Logger = {
  info(event, details) {
    console.log(
      JSON.stringify({
        time: new Date().toISOString(),
        level: "info",
        event,
        ...details,
      }),
    );
  },
  error(event, details) {
    console.error(
      JSON.stringify({
        time: new Date().toISOString(),
        level: "error",
        event,
        ...details,
      }),
    );
  },
};
