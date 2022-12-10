import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { audioMessageStyles } from './audio-message.styles'

@customElement('audio-message')
export class AudioMessageElement extends LitElement {
    static styles = [audioMessageStyles]

    render() {
        return html`
        `
    }
}

declare global {
    interface HTMLElementTagNameMap {
      'audio-message': AudioMessageElement
    }
}