import { request } from "./request.js";

export async function retryRequest(url, options, config, retries) {
  try {
    return await request(url, options, config);
  } catch (err) {
    if (retries > 0) {
      return retryRequest(url, options, config, retries - 1);
    }
    throw err;
  }
}
