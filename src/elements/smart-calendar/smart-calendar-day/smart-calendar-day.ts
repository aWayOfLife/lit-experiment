import { LitElement, html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import smartCalendarDaystyles from './smart-calendar-day.styles.scss?inline';
import { format } from 'date-fns';

@customElement('smart-calendar-day')
export class SmartCalendarDayElement extends LitElement {
  static styles = unsafeCSS(smartCalendarDaystyles);
  @property({ type: Object })
  day: Date = new Date();

  render() {
    return html` 
        <div class="smart-calendar-day">
            ${format(this.day, 'd')}
        </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'smart-calendar-day': SmartCalendarDayElement;
  }
}
