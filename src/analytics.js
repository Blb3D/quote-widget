export class Analytics {
  constructor({ endpoint = null } = {}) {
    this.endpoint = endpoint;
  }

  async logEvent(eventName, payload = {}) {
    const event = {
      name: eventName,
      timestamp: Date.now(),
      payload
    };
    console.log('Analytics event:', event);

    if (this.endpoint) {
      try {
        await fetch(this.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(event)
        });
      } catch (err) {
        console.warn('Analytics: failed to send event', err);
      }
    }
  }
}
