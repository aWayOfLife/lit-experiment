import { LitElement, css, html } from 'lit'
import { customElement } from 'lit/decorators.js'

@customElement('action-button')
export class ActionButtonElement extends LitElement {
    static styles = css`
        .action-button {
            width: 42px;
            height: 42px;
            border-radius: 21px;
            background-color: #2caffe;
            display: flex;
            justify-content: center;
            align-items: center;
            border: unset;
            cursor: pointer;
        }
        ::slotted(*) {
            color: white;
            font-size: 24px;
        }
    `;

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