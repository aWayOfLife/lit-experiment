import { LitElement, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import './smart-calendar.styles.scss';
import smartCalendarstyles from './smart-calendar.styles.scss?inline';

@customElement('smart-calendar')
export class SmartCalendarElement extends LitElement {
  static styles = unsafeCSS(smartCalendarstyles);

  render() {
    return html` <div class="smart-calendar">Calendar</div> `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'smart-calendar': SmartCalendarElement;
  }
}
