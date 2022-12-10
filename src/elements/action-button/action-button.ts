import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { actionButtonStyles } from './action-button.styles'

@customElement('action-button')
export class ActionButtonElement extends LitElement {
    static styles = [actionButtonStyles]
    render() {
        return html`
            <button class='action-button'>
                <slot></slot>
            </button>
        `
    }
}

declare global {
    interface HTMLElementTagNameMap {
      'action-button': ActionButtonElement
    }
}