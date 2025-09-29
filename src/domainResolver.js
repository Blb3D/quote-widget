export class DomainResolver {
  constructor(mapping = [], fallbackDomain = '') {
    this.mapping = mapping;
    this.fallback = fallbackDomain;
  }

  resolve(url) {
    try {
      const hostname = new URL(url).hostname;
      for (const m of this.mapping) {
        if (hostname.includes(m.urlSubstring)) {
          return m.mappedDomain;
        }
      }
      return this.fallback;
    } catch {
      return this.fallback;
    }
  }
}
