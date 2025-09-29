import { HttpClient } from './httpClient.js';
import { DomainResolver } from './domainResolver.js';
import { Analytics } from './analytics.js';

export class QuoteWidget {
  constructor(options) {
    this.options = options;
    this.http = new HttpClient();
    this.domainResolver = new DomainResolver(
      options.domainMap || [],
      options.fallbackDomain || ''
    );
    this.analytics = new Analytics({ endpoint: options.analyticsEndpoint });
  }

  init() {
    document.addEventListener('DOMContentLoaded', () => {
      const root = document.querySelector(this.options.rootSelector);
      if (!root) {
        console.warn('QuoteWidget: root container not found:', this.options.rootSelector);
        return;
      }
      this.mount(root);
    });
  }

  mount(root) {
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = this.options.inputPlaceholder || 'Enter value';

    const button = document.createElement('button');
    button.textContent = this.options.buttonText || 'Get Quote';

    const result = document.createElement('div');
    result.style.marginTop = '10px';

    root.append(input, button, result);

    button.addEventListener('click', async () => {
      const val = Number(input.value);
      if (isNaN(val)) {
        result.textContent = 'Please enter a number';
        return;
      }

      this.analytics.logEvent('quote_requested', { value: val });

      const domain = this.domainResolver.resolve(window.location.href);
      const url = `${this.options.apiBaseUrl}/api/estimate?value=${val}`;

      try {
        const resp = await this.http.get(url);
        result.textContent = `Estimated cost: ${resp.estimate}`;
        this.analytics.logEvent('quote_received', { response: resp });
      } catch (err) {
        result.textContent = `Error: ${err.message}`;
        this.analytics.logEvent('quote_error', { error: err.message });
      }
    });
  }
}
