export async function request(url, options = {}, config) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeout);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal
    });

    clearTimeout(timer);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    return await res.json();

  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}
