import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

@customElement('user-card')
export class UserCardElement extends LitElement {
    static styles = css`
        .user-card {
            width: 360px;
            height: 400px;
            border-radius: 24px;
            background-color: #f6f6f6;
            padding: 25px;
            box-sizing: border-box;
            cursor: pointer;
        }
        .user-card-details {
            display: flex;
            justify-content: space-between;
            margin-top: 16px;
        }
        .user-card-image {
            width: 310px;
            height: 285px;
            border-radius: 16px;
            background-color: #eeeeee;
            object-fit: cover;
            display: block;
        }
        .user-card-name {
            font-size: 20px;
            color: #202020;
        }
        .user-card-role {
            font-size: 14px;
            color: #7d7d7d;
        }
    `;

    @property({type: String})
    imageUrl: string = ''
    @property({type: String})
    name: string = ''
    @property({type: String})
    designation: string = ''

    render() {
        return html`
        <div class='user-card' @click=${this._handleCardClick}>
            <img class='user-card-image' src=${this.imageUrl} alt='${this.name}-image' />
            <div class='user-card-details'>
                <div>
                    <div class='user-card-name'>${this.name}</div>
                    <div class='user-card-role'>${this.designation}</div>
                </div>
                <action-button @click=${this._handleAddClick}>
                    <md-icon class='action-button-icon'>add</md-icon>
                </action-button>
            </div>
        </div>
        `
    }

    private _handleAddClick(event: Event) {
        event.stopPropagation()
        this.dispatchEvent(new CustomEvent('addClick'))
    }

    private _handleCardClick(event: Event) {
        event.stopPropagation()
        this.dispatchEvent(new CustomEvent('cardClick'))
    }
}


declare global {
    interface HTMLElementTagNameMap {
      'user-card': UserCardElement
    }
}