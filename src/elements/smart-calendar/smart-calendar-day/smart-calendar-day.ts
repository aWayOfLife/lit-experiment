import { LitElement, html, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import smartCalendarDaystyles from './smart-calendar-day.styles.scss?inline';
import { format, isAfter, isBefore, isToday, startOfDay, startOfToday } from 'date-fns';

@customElement('smart-calendar-day')
export class SmartCalendarDayElement extends LitElement {
  static styles = unsafeCSS(smartCalendarDaystyles);
  @property({ type: Object })
  day: Date = new Date();

  @state()
  isSelectedDay = false;

  @state()
  isActivityDay = false;

  render() {
    console.log(isToday(this.day))
    return html` 
        <div class="smart-calendar-day ${this.getClasses(this.day)}" @click=${() => this.handleDayClick(this.day)}>
            ${format(this.day, 'd')}
        </div>
    `;
  }

  getClasses(day: Date): string {
    let classes = '';
    if (isToday(day)) {
        classes+=' current-day'
    }
    if (isAfter(day, startOfToday())) {
        classes+=' future-day'
    }
    if (isBefore(day, startOfToday())) {
        classes+=' past-day'
    }
    if (this.isSelectedDay) {
        classes+=' selected-day'
    }
    if (this.isActivityDay) {
        classes+=' activity-day'
    }
    return classes;
  }

  handleDayClick(day: Date) {
    this.isSelectedDay = !this.isSelectedDay;
    this.isActivityDay = !this.isActivityDay;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'smart-calendar-day': SmartCalendarDayElement;
  }
}
