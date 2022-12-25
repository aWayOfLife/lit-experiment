import { LitElement, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import smartCalendarstyles from './smart-calendar.styles.scss?inline';

@customElement('smart-calendar')
export class SmartCalendarElement extends LitElement {
  static styles = unsafeCSS(smartCalendarstyles);

  render() {
    return html` <div class="smart-calendar">
      <div class="calendar-header">
        <div class="month-year-wrapper">
          <div class="month">December</div>
          <div class="year">2022</div>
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
      </div>
    </div> `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'smart-calendar': SmartCalendarElement;
  }
}
