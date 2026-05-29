export class Cache {
  constructor() {
    this.store = new Map();
  }

  get(key) {
    const data = this.store.get(key);
    if (!data) return null;

    if (data.expiry < Date.now()) {
      this.store.delete(key);
      return null;
    }

    return data.value;
  }

  set(key, value, ttl) {
    this.store.set(key, {
      value,
      expiry: Date.now() + ttl
    });
  }

  clear() {
    this.store.clear();
  }
}
