import { QuoteWidget } from './widget.js';

const config = window.__QUOTE_WIDGET_CONFIG__;
if (config) {
  const widget = new QuoteWidget(config);
  widget.init();
} else {
  console.warn('QuoteWidget: no config object present (window.__QUOTE_WIDGET_CONFIG__)');
}
