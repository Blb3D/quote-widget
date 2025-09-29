export class HttpClient {
  constructor({
    retryCount = 3,
    retryStatus = [408, 429, 500, 502, 503, 504],
    backoffBase = 100
  } = {}) {
    this.retryCount = retryCount;
    this.retryStatus = retryStatus;
    this.backoffBase = backoffBase;
  }

  async request(url, { method = 'GET', body = null, headers = {}, ...rest } = {}) {
    let attempt = 0;
    const isFormData = body instanceof FormData || body instanceof URLSearchParams;
    const config = {
      method,
      headers: {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...headers
      },
      ...rest
    };
    if (body != null) {
      config.body = isFormData ? body : JSON.stringify(body);
    }

    while (attempt <= this.retryCount) {
      try {
        const res = await fetch(url, config);
        if (!res.ok && this.retryStatus.includes(res.status)) {
          throw res;
        }
        const txt = await res.text();
        try {
          return JSON.parse(txt);
        } catch {
          return txt;
        }
      } catch (err) {
        if (attempt === this.retryCount) {
          throw new Error(`HttpClient failed after ${attempt + 1} attempts: ${err}`);
        }
        attempt++;
        const waitMs = this.backoffBase * 2 ** attempt;
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }

  get(url, opts = {}) {
    return this.request(url, { ...opts, method: 'GET' });
  }
  post(url, body, opts = {}) {
    return this.request(url, { ...opts, method: 'POST', body });
  }
  put(url, body, opts = {}) {
    return this.request(url, { ...opts, method: 'PUT', body });
  }
  patch(url, body, opts = {}) {
    return this.request(url, { ...opts, method: 'PATCH', body });
  }
  delete(url, opts = {}) {
    return this.request(url, { ...opts, method: 'DELETE' });
  }
}
