import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'

@customElement('showcase-element')
export class ShowcaseElement extends LitElement {

  render() {
    return html`
      <div>
        <user-card name="Katrina Fox" designation="Senior Frontend Developer" imageUrl="https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"></user-card>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'showcase-element': ShowcaseElement
  }
}
