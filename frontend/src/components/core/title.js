import { LitElement, html, css } from 'lit';
import { resetStyles } from '../../utils/reset-styles.js';

export class StarfolkTitle extends LitElement {
  static properties = {
    level: { type: Number },
    text: { type: String },
    gap: { type: String },
    align: { type: String },
    justify: { type: String },
    padding: { type: String },
    margin: { type: String },
  };

  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        padding-bottom: 20px;
        gap: 8px;
      }

      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        margin: 0;
        font-family: var(--font-family-base);
        font-weight: var(--font-weight-normal);
        font-size: 32px;
        line-height: 38px;
        letter-spacing: -0.03em;
        color: var(--color-text-primary);
      }

      h3 {
        font-size: 16px;
        line-height: 160%;
        font-weight: var(--font-weight-semibold);
      }
    `,
  ];

  constructor() {
    super();
    this.level = 1;
    this.text = '';
    this.gap = '8px';
    this.align = 'flex-start';
    this.justify = 'flex-start';
    this.padding = '0 0 0 0';
    this.margin = '0 0 20px 0';
  }

  updated() {
    this.style.gap = this.gap;
    this.style.alignItems = this.align;
    this.style.justifyContent = this.justify;
    this.style.padding = this.padding;
    this.style.margin = this.margin;
  }

  render() {
    const content = this.text || html`<slot></slot>`;

    switch (this.level) {
      case 1:
        return html`<h1>${content}</h1>`;
      case 2:
        return html`<h2>${content}</h2>`;
      case 3:
        return html`<h3>${content}</h3>`;
      case 4:
        return html`<h4>${content}</h4>`;
      case 5:
        return html`<h5>${content}</h5>`;
      case 6:
        return html`<h6>${content}</h6>`;
      default:
        return html`<h1>${content}</h1>`;
    }
  }
}

customElements.define('starfolk-title', StarfolkTitle);
