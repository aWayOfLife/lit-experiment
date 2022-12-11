import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { audioMessageStyles } from './audio-message.styles'
import { styleMap } from 'lit/directives/style-map.js';


@customElement('audio-message')
export class AudioMessageElement extends LitElement {
    static styles = [audioMessageStyles]
    total = 200
    elapsed = 88
    level = [
        1, 1, 2, 5, 3, 2, 5, 4, 4, 6, 3, 7, 8, 4, 8, 6, 7, 6, 4, 2, 3, 1, 3, 2, 3, 5, 6, 8, 4, 3, 3, 5, 1, 2, 2, 2, 1, 1
    ]
    render() {
        return html`
            <div class='audio-message'>
                <action-button buttonIcon='play_arrow'></action-button>
                <div class='waveform'>
                    ${this.level.map((level:number, i:number)=> this._getWave(level, i))}
                </div>
            </div>
        `
    }

    private _getWave(level: number, index: number) {
            return html`
                <div key=${index} class='wave' style=${styleMap(this._getWaveHeightFromLevel(level, index))}></div>
            `   
    }

    private _getWaveColor(index: number, total: number, elapsed: number) {
        return index < (elapsed/total) * 38 ? '#2caffe' : '#cccccc'
    }

    private _getWaveHeightFromLevel(level: number, index: number) {
        return { height: `${(level/8) * 42}px`, backgroundColor: this._getWaveColor(index, this.total, this.elapsed) }
    }
}

declare global {
    interface HTMLElementTagNameMap {
      'audio-message': AudioMessageElement
    }
}

