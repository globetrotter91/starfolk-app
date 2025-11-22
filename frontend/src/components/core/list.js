import { LitElement, html, css } from 'lit';
import { resetStyles } from '../../utils/reset-styles.js';

export class StarfolkList extends LitElement {
  static properties = {
    items: { type: Array },
    ordered: { type: Boolean },
    clickable: { type: Boolean },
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
        padding-bottom: 16px;
        gap: 8px;
      }

      ul,
      ol {
        margin: 0;
        padding-left: 24px;
        font-family: var(--font-family-base);
        font-weight: var(--font-weight-normal);
        font-size: 14px;
        line-height: 160%;
        color: var(--color-text-secondary);
      }

      ul {
        list-style-type: disc;
      }

      ol {
        list-style-type: decimal;
      }

      li {
        margin-bottom: 8px;
      }

      li:last-child {
        margin-bottom: 0;
      }

      .clickable li {
        cursor: pointer;
        padding: 8px;
        border-radius: 4px;
        transition: background-color 150ms ease;
      }

      .clickable li:hover {
        background-color: var(--color-surface-hover);
      }
    `,
  ];

  constructor() {
    super();
    this.items = [];
    this.ordered = false;
    this.clickable = false;
    this.gap = '8px';
    this.align = 'flex-start';
    this.justify = 'flex-start';
    this.padding = '0 0 16px 0';
    this.margin = '0';
  }

  updated() {
    this.style.gap = this.gap;
    this.style.alignItems = this.align;
    this.style.justifyContent = this.justify;
    this.style.padding = this.padding;
    this.style.margin = this.margin;
  }

  render() {
    const classes = this.clickable ? 'clickable' : '';
    const listItems = html`
      ${this.items.map(
        (item, index) => html`
          <li @click=${this.clickable ? (e) => this._handleItemClick(e, item, index) : null}>
            ${typeof item === 'string' ? item : item.text || item.name || item}
          </li>
        `
      )}
      <slot></slot>
    `;

    return this.ordered
      ? html`<ol class="${classes}">
          ${listItems}
        </ol>`
      : html`<ul class="${classes}">
          ${listItems}
        </ul>`;
  }

  _handleItemClick(e, item, index) {
    this.dispatchEvent(
      new CustomEvent('item-click', {
        detail: { item, index },
        bubbles: true,
        composed: true,
      })
    );
  }
}

customElements.define('starfolk-list', StarfolkList);
