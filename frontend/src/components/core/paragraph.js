import { LitElement, html, css } from 'lit';
import { resetStyles } from '../../utils/reset-styles.js';

export class StarfolkParagraph extends LitElement {
  static properties = {
    text: { type: String },
    secondary: { type: Boolean },
    small: { type: Boolean },
    gap: { type: String },
    align: { type: String },
    justify: { type: String },
    padding: { type: String },
    margin: { type: String },
    maxCharacters: { type: Number },
  };

  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        padding-bottom: 16px;
        gap: 8px;
      }

      p {
        margin: 0;
        font-family: var(--font-family-base);
        font-weight: var(--font-weight-normal);
        font-size: 14px;
        line-height: 160%;
        color: var(--color-text-primary);
        text-align: left;
      }
    `,
  ];

  constructor() {
    super();
    this.text = '';
    this.secondary = false;
    this.small = false;
    this.gap = '8px';
    this.align = 'flex-start';
    this.justify = 'flex-start';
    this.padding = '0 0 0 0';
    this.margin = '0 0 16px 0';
    this.maxCharacters = null;
  }

  updated() {
    this.style.gap = this.gap;
    this.style.alignItems = this.align;
    this.style.justifyContent = this.justify;
    this.style.padding = this.padding;
    this.style.margin = this.margin;
  }

  render() {
    let displayText = this.text;

    // Apply truncation if maxCharacters is specified and text exceeds the limit
    if (this.maxCharacters && displayText && displayText.length > this.maxCharacters) {
      displayText = displayText.substring(0, this.maxCharacters) + '...';
    }

    return html` <p>${displayText || html`<slot></slot>`}</p> `;
  }
}

customElements.define('starfolk-paragraph', StarfolkParagraph);
