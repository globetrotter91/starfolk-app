import { LitElement, html, css } from 'lit';
import { resetStyles } from '../../utils/reset-styles.js';

export class StarfolkCharacterIcon extends LitElement {
  static properties = {
    image: { type: String }, // 'light' or 'dark'
    size: { type: String },
    strokeColor: { type: String }, // Color for the border stroke
  };

  static styles = [
    resetStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .icon-container {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: #f5f5f5;
        width: 100%;
        height: 100%;
        overflow: hidden;
        position: relative;
      }

      .icon-container.has-stroke {
        border: 2px solid var(--stroke-color, #464343);
      }

      .icon-container img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    `,
  ];

  constructor() {
    super();
    this.image = 'light';
    this.size = '24px';
    this.strokeColor = null;
  }

  updated() {
    this.style.width = this.size;
    this.style.height = this.size;
    if (this.strokeColor) {
      this.style.setProperty('--stroke-color', this.strokeColor);
    }
  }

  render() {
    const hasStroke = this.strokeColor ? 'has-stroke' : '';
    const lightSvg = html`<img src="/images/light.svg" alt="Character Icon Light" />`;
    const darkSvg = html`<img src="/images/dark.svg" alt="Character Icon Dark" />`;

    return html`
      <div class="icon-container ${hasStroke}">${this.image === 'dark' ? darkSvg : lightSvg}</div>
    `;
  }
}

customElements.define('starfolk-character-icon', StarfolkCharacterIcon);
