import { LitElement, html, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import smartCalendarstyles from './smart-calendar.styles.scss?inline';
import { eachDayOfInterval, endOfMonth, format, isSameDay, startOfMonth, startOfToday } from 'date-fns';

export interface SmartCalendarDate {
  day: Date;
  isSelectedDay: boolean;
  isActivityDay: boolean;
}
@customElement('smart-calendar')
export class SmartCalendarElement extends LitElement {
  static styles = unsafeCSS(smartCalendarstyles);

  @state()
  today: Date = startOfToday();

  @state()
  smartCalendarDays: SmartCalendarDate[] = [];

  connectedCallback() {
    super.connectedCallback();
    this.smartCalendarDays = eachDayOfInterval({ start: startOfMonth(this.today), end: endOfMonth(this.today) }).map((day) => ({ day, isSelectedDay: false, isActivityDay: false }));
  }

  render() {
    return html`
      <div class="smart-calendar">
        <div class="calendar-header">
          <div class="month-year-wrapper">
            <div class="month">${format(this.today, 'MMMM')}</div>
            <div class="year">${format(this.today, 'yyyy')}</div>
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

          ${this.smartCalendarDays.map((day) => html`<smart-calendar-day @dayClick=${this.handleDayClick} .key=${day} .smartCalendarDay=${day}></smart-calendar-day>`)}
        </div>
      </div>
    `;
  }

  handleDayClick(event: CustomEvent) {
    this.smartCalendarDays = [...this.smartCalendarDays.map((day) => ({ ...day, isSelectedDay: isSameDay(day.day, event.detail.day) }))];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'smart-calendar': SmartCalendarElement;
  }
}
