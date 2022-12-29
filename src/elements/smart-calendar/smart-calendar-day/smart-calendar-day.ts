import { LitElement, html, svg, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import smartCalendarDaystyles from './smart-calendar-day.styles.scss?inline';
import { format, isAfter, isBefore, isToday, startOfToday } from 'date-fns';
import { SmartCalendarDate } from '../smart-calendar';

enum Rotation {
  Default = '0',
  Quarter = '45',
  Half = '90',
  ThreeQuarter = '135',
}

@customElement('smart-calendar-day')
export class SmartCalendarDayElement extends LitElement {
  static styles = unsafeCSS(smartCalendarDaystyles);
  @property({
    type: Object,
  })
  smartCalendarDay: SmartCalendarDate | undefined;

  render() {
    return html`
      <div class="smart-calendar-day ${this.getClasses(this.smartCalendarDay?.day)}" @click=${() => this.handleDayClick(this.smartCalendarDay?.day as Date)}>
        ${this.smartCalendarDay ? format(this.smartCalendarDay?.day as Date, 'd') : ''}
        ${this.smartCalendarDay?.isActivityDay
          ? svg`
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" transform="translate(-11 -11) rotate(${this.getRotation()})"><defs><style>.a{fill:#202020;}</style></defs><path class="a" d="M544.766,644.292a1,1,0,0,1-.694-1.72l6.967-6.714c-.9.452-1.849.917-2.8,1.372a71.276,71.276,0,0,1-6.624,2.838c-2.635.927-4.018,1.025-4.775.338a1.432,1.432,0,0,1-.463-1.231c.057-.578.391-1.4,2.357-3.092a2.506,2.506,0,0,1-1.229-.09,1.5,1.5,0,0,1-.946-.973,2.4,2.4,0,0,1,.6-2.062,12.368,12.368,0,0,1,1.74-1.753c-1.842-.1-2.742-.492-3.055-1.274-.3-.754.06-1.52,1.074-2.276,3.852-2.873,14.918-5.243,15.387-5.342a1,1,0,0,1,.709,1.843c-.036.021-3.609,2.1-7.211,4.48l-.581.387a1,1,0,0,1-.33,1.886c-.062.007-1.241.148-2.7.24q-.791.587-1.429,1.106a14.165,14.165,0,0,0-1.9,1.776,29.335,29.335,0,0,0,6.377-2.921c1.278-.707,2.512-1.43,3.517-2.034,1.415-.888,2.379-1.465,2.4-1.476a1,1,0,0,1,1.052,1.7c-.017.011-.984.627-2.4,1.479-1.242.779-2.835,1.8-4.437,2.882-4.249,2.871-5.922,4.4-6.579,5.14,1.058-.19,3.53-.935,9.1-3.617,4.314-2.078,8.341-4.285,8.381-4.307a1,1,0,0,1,1.175,1.6l-7.411,7.141,4.224-2.06a1,1,0,0,1,.877,1.8l-9.919,4.838A1,1,0,0,1,544.766,644.292Zm-6.5-15.149a18.342,18.342,0,0,0,3.091.049l.12-.006q1.205-.876,2.7-1.876c.729-.488,1.463-.966,2.174-1.421C543.332,626.768,540.009,627.924,538.267,629.143Z" transform="translate(-535.734 -622.292)"/></svg>
            `
          : null}
      </div>
    `;
  }

  getClasses(day: Date | undefined): string {
    let classes = '';
    if (!day) {
      classes += 'blank-day';
    }
    if (isToday(day as Date)) {
      classes += ' current-day';
    }
    if (isAfter(day as Date, startOfToday())) {
      classes += ' future-day';
    }
    if (isBefore(day as Date, startOfToday())) {
      classes += ' past-day';
    }
    if (this.smartCalendarDay?.isSelectedDay) {
      classes += ' selected-day';
    }
    if (this.smartCalendarDay?.isActivityDay) {
      classes += ' activity-day';
    }
    return classes;
  }

  getRotation() {
    // const randomRotation = +Object.values(Rotation)[Math.floor(Math.random() * Object.values(Rotation).length)];
    return Rotation.Default;
  }

  handleDayClick(day: Date) {
    this.dispatchEvent(
      new CustomEvent('dayClick', {
        detail: {
          day,
        },
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'smart-calendar-day': SmartCalendarDayElement;
  }
}
