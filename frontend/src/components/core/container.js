import { LitElement, html, css } from 'lit';
import { resetStyles } from '../../utils/reset-styles.js';

export class StarfolkContainer extends LitElement {
  static properties = {
    width: { type: String },
    height: { type: String },
    direction: { type: String },
    justify: { type: String },
    align: { type: String },
    gap: { type: String },
    padding: { type: String },
    wrap: { type: Boolean },
  };

  static styles = [
    resetStyles,
    css`
      :host {
        display: flex;
        box-sizing: border-box;
      }
    `,
  ];

  constructor() {
    super();
    this.width = '100%';
    this.height = 'auto';
    this.direction = 'row';
    this.justify = 'flex-start';
    this.align = 'stretch';
    this.gap = '0';
    this.padding = '0';
    this.wrap = false;
  }

  updated() {
    this.style.width = this.width;
    this.style.height = this.height;
    this.style.flexDirection = this.direction;
    this.style.justifyContent = this.justify;
    this.style.alignItems = this.align;
    this.style.gap = this.gap;
    this.style.padding = this.padding;
    this.style.flexWrap = this.wrap ? 'wrap' : 'nowrap';
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('starfolk-container', StarfolkContainer);
