export function createLogger(enabled) {
  return {
    log: (...args) => {
      if (enabled) console.log("[OwO]", ...args);
    }
  };
}
