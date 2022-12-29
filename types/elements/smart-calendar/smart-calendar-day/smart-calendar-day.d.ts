import { LitElement } from 'lit';
import { SmartCalendarDate } from '../smart-calendar';
declare enum Rotation {
    Default = "0",
    Quarter = "45",
    Half = "90",
    ThreeQuarter = "135"
}
export declare class SmartCalendarDayElement extends LitElement {
    static styles: import("lit").CSSResult;
    smartCalendarDay: SmartCalendarDate | undefined;
    render(): import("lit-html").TemplateResult<1>;
    getClasses(day: Date | undefined): string;
    getRotation(): Rotation;
    handleDayClick(day: Date): void;
}
declare global {
    interface HTMLElementTagNameMap {
        'smart-calendar-day': SmartCalendarDayElement;
    }
}
export {};
