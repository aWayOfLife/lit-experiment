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
    .waveform-container {
        display: flex;
        flex: 1;
        position: relative;
        height: 42px;
        margin-right: 10px;
    }
    .waveform-container .waveform-background {
        background-color: #cccccc;
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
    }
    .waveform-container .waveform-progress {
        background-color: #2caffe;
        width: 40%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
    }
    .waveform-container .waveform {
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        display: flex;
        justify-content: space-between;
        align-items: center
    }
    .wave {
        width: 4px;
        max-height: 42px;
        border-radius: 2px;
        background-color: black;
    }
`