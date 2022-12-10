import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { audioMessageStyles } from './audio-message.styles'

@customElement('audio-message')
export class AudioMessageElement extends LitElement {
    static styles = [audioMessageStyles]

    render() {
        return html`
            <div class='audio-message'>
                <action-button buttonIcon='play_arrow'></action-button>
                <div class='waveform'>
                    ${Array(38).fill(0).map((_:number, i:number)=> this._getWave(i))}
                </div>
            </div>
        `
    }

    private _getWave(index: number) {
            return html`
                <div key=${index} class='wave'></div>
            `   
    }
}

declare global {
    interface HTMLElementTagNameMap {
      'audio-message': AudioMessageElement
    }
}