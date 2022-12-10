import { css } from "lit";

export const audioMessageStyles = css`
    .audio-message {
        background-color: #f6f6f6;
        width: 360px;
        height: 72px;
        border-radius: 36px;
        padding: 15px;
        display: flex;
        gap: 16px;
        align-items: center;
        box-sizing: border-box;
    }
    .waveform {
        display: flex;
        gap: 3px;
        align-items: center;
    }
    .wave {
        width: 4px;
        height: 42px;
        background-color: #2caffe;
        border-radius: 2px;
    }
`