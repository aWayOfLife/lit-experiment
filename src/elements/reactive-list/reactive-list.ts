import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

export interface ReactiveObject {
  id?: number;
  color?: string;
}

@customElement('reactive-list')
export class ReactiveListElement extends LitElement {
  @property({ type: Array })
  objectList: ReactiveObject[] = [];

  @property({ type: Object })
  object: ReactiveObject = {};

  @property({ type: Array })
  list: string[] = [];
  render() {
    return html`
      <div>Simple array</div>
      <div class="list">${this.list.map((item) => html`<div>${item}</div>`)}</div>
      <div>Object array</div>
      <div class="list">${this.objectList.map((item) => html`<div>${item.color}</div>`)}</div>
      <div>Object</div>
      <div class="list">${this.object?.color}</div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'reactive-list': ReactiveListElement;
  }
}
