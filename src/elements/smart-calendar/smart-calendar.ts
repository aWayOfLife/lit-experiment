import { LitElement, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import smartCalendarstyles from './smart-calendar.styles.scss?inline';
import { eachDayOfInterval, endOfMonth, format, startOfMonth, startOfToday } from 'date-fns';

@customElement('smart-calendar')
export class SmartCalendarElement extends LitElement {
  static styles = unsafeCSS(smartCalendarstyles);

  render() {
    const today = startOfToday();
    const days = eachDayOfInterval({start: startOfMonth(today), end: endOfMonth(today)})
    return html` <div class="smart-calendar">
      <div class="calendar-header">
        <div class="month-year-wrapper">
          <div class="month">${format(today, 'MMMM')}</div>
          <div class="year">${format(today, 'yyyy')}</div>
        </div>
        <div class="month-toggle-wrapper">
            <div class="month-toggle">
              <mat-icon icon="chevron_left"></mat-icon>
            </div>
            <div class="month-toggle">
              <mat-icon icon="chevron_right"></mat-icon>
            </div>
        </div>
      </div>
      <div class="calendar-body">
        <div class="weekday">Su</div>
        <div class="weekday">Mo</div>
        <div class="weekday">Tu</div>
        <div class="weekday">We</div>
        <div class="weekday">Th</div>
        <div class="weekday">Fr</div>
        <div class="weekday">Sa</div>

        ${days.map(day => html`<smart-calendar-day .key=${day} .day=${day}></smart-calendar-day>`)}
      </div>
    </div> `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'smart-calendar': SmartCalendarElement;
  }
}
