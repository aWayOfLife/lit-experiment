import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { BottomNavMenuItem } from './elements/elements';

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
      icon: 'home',
      isActive: true
    },
    {
      icon: 'home',
      isActive: false
    },
    {
      icon: 'home',
      isActive: false
    },
    {
      icon: 'home',
      isActive: false
    }
  ]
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
          <mat-icon icon="dashboard_outlined_icon"></mat-icon>
        </div>
        <div class="showcase-item">
          <mat-icon icon="dashboard_outlined_icon"></mat-icon>
        </div>
      </div>
    `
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
