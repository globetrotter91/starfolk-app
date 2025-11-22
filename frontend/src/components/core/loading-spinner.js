import { LitElement, html, css } from 'lit';
import { resetStyles } from '../../utils/reset-styles.js';

export class StarfolkLoadingSpinner extends LitElement {
  static properties = {
    size: { type: String },
    color: { type: String },
  };

  static styles = [
    resetStyles,
    css`
      :host {
        display: inline-block;
      }

      .spinner {
        border: 3px solid var(--color-border);
        border-top: 3px solid var(--color-accent);
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `,
  ];

  constructor() {
    super();
    this.size = '24px';
    this.color = 'var(--color-accent)';
  }

  updated() {
    this.style.width = this.size;
    this.style.height = this.size;
  }

  render() {
    return html`<div
      class="spinner"
      style="width: ${this.size}; height: ${this.size}; border-top-color: ${this.color};"
    ></div>`;
  }
}

customElements.define('starfolk-loading-spinner', StarfolkLoadingSpinner);
