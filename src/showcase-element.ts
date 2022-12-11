import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import moment from 'moment';
import { AudioMessageData, BottomNavMenuItem, SlotViewerData } from './elements/elements';

@customElement('showcase-element')
export class ShowcaseElement extends LitElement {
  static styles = css`
        .showcase {
            padding: 20px;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: repeat(2, 1fr);
            gap: 20px;
        }
        .showcase-item {
          display: grid;
          place-items: center;
        }
    `;

  @state()
  bottomNavMenuItems: BottomNavMenuItem[] = [
    {
      icon: 'door_sliding',
      isActive: true
    },
    {
      icon: 'shopping_basket',
      isActive: false
    },
    {
      icon: 'margin',
      isActive: false
    },
    {
      icon: 'dns',
      isActive: false
    }
  ]

  slotViewerData: SlotViewerData = {
    date: moment(),
    slots: [true, true, false, true, false, true, true, false, true, false, false, true, true, true, true, false, true, false, true, true, true, false, false, true]
  }

  playInterval: any;

  audioMessageData: AudioMessageData = {
    duration: 60,
    elapsed: 0,
    levels: [
      1, 1, 2, 5, 3, 2, 5, 4, 4, 6, 3, 7, 8, 4, 8, 6, 7, 6, 4, 2, 5, 4, 4, 6, 3, 7, 3, 1, 3, 2, 3, 5, 6, 8, 4, 3, 3, 5, 1, 2, 2, 2, 1, 1
    ],
    isPlaying: false
  }

  imageUrl = "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"

  render() {
    return html`
      <div class="showcase">
        <div class="showcase-item">
          <user-card name="Katrina Fox" @cardClick=${this._handleCardClick} @addClick=${this._handleAddClick} designation="Senior Frontend Developer" imageUrl=${this.imageUrl}></user-card>
        </div>
        <div class="showcase-item">
          <bottom-nav .menuItems=${this.bottomNavMenuItems} @bottomNavActiveMenuItemChange=${this._handleBottomNavActiveMenuItemChange}></bottom-nav>
        </div>
        <div class="showcase-item">
          <slots-viewer .slotViewerData=${this.slotViewerData}></slots-viewer>
        </div>
        <div class="showcase-item">
          <audio-message @playToggle=${this._handlePlayToggle} .audioMessageData=${this.audioMessageData}></audio-message>
        </div>
      </div>
    `
  }

  private _handlePlayToggle(event: CustomEvent) {
    console.log('playToggle', event);
    if (this.audioMessageData.isPlaying) {
      clearInterval(this.playInterval);
      this.playInterval = null;
      this.audioMessageData = JSON.parse(JSON.stringify({...this.audioMessageData, isPlaying: false}))
    } else {
      this.audioMessageData = JSON.parse(JSON.stringify({...this.audioMessageData, isPlaying: true}))
      this.playInterval = setInterval(() => {
        console.log('here');
        this.audioMessageData = JSON.parse(JSON.stringify({...this.audioMessageData, elapsed: (this.audioMessageData.elapsed || 0) + 1 }))
        if (this.audioMessageData.elapsed as number >= (this.audioMessageData.duration as number)) {
          clearInterval(this.playInterval)
          this.audioMessageData = JSON.parse(JSON.stringify({...this.audioMessageData, elapsed: 0 }))
        }
      }, 200)
    }
  }

  private _handleCardClick(event: Event) {
    console.log('card click', event)
  }

  private _handleAddClick(event: Event) {
    console.log('add click', event)
  }

  private _handleBottomNavActiveMenuItemChange(event: CustomEvent) {
    console.log('handleBottomNavActiveMenuItemChange', event)
    this.bottomNavMenuItems = [...this.bottomNavMenuItems.map((menuItem, i) => ({...menuItem, isActive: i === +event.detail.activeItemIndex}))]
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'showcase-element': ShowcaseElement
  }
}
