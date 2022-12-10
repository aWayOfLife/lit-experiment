import { css } from "lit";

export const bottomNavStyles = css`
    .bottom-nav {
        height: 72px;
        width: 360px;
        display: grid;
        place-items: center;
        border-radius: 24px;
        background-color: #f6f6f6;
        box-sizing: border-box;
        padding: 0 48px;
    }
    .bottom-nav-menu-items {
        display: flex;
        justify-content: space-between;
        width: 100%;
    }
    .bottom-nav-menu-items md-icon {
        font-size: 20px;
        padding-bottom: 4px;
        border-bottom: 2px solid transparent;
        cursor: pointer;
        color: #cccccc;
    }
    .bottom-nav-menu-items md-icon.active {
        border-bottom: 2px solid #2caffe;
        color: #202020;
    }
`