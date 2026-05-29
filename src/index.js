import { request } from "./core/request.js";
import { retryRequest } from "./core/retry.js";
import { defaultConfig } from "./core/timeout.js";
import { Cache } from "./features/cache.js";
import { Dedup } from "./features/dedup.js";
import { createLogger } from "./utils/logger.js";

class OwOFetch {
  constructor(config = {}) {
    this.config = { ...defaultConfig, ...config };

    this.cache = new Cache();
    this.dedup = new Dedup();
    this.logger = createLogger(this.config.debug);
  }

  async get(url, options = {}) {
    const cached = this.cache.get(url);
    if (cached) {
      this.logger.log("CACHE HIT:", url);
      return cached;
    }

    if (this.dedup.has(url)) {
      this.logger.log("DEDUP HIT:", url);
      return this.dedup.get(url);
    }

    const promise = retryRequest(
      url,
      options,
      this.config,
      this.config.retries
    ).then(data => {
      this.cache.set(url, data, this.config.cacheTime);
      this.dedup.delete(url);
      return data;
    }).catch(err => {
      this.dedup.delete(url);
      throw err;
    });

    this.dedup.set(url, promise);
    return promise;
  }

  post(url, body, options = {}) {
    return retryRequest(
      url,
      {
        ...options,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(options.headers || {})
        },
        body: JSON.stringify(body)
      },
      this.config,
      this.config.retries
    );
  }

  clearCache() {
    this.cache.clear();
  }

  enableDebug() {
    this.config.debug = true;
    this.logger = createLogger(true);
  }
}

const owo = new OwOFetch();
export default owo;
