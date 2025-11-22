import { LitElement, html, css } from 'lit';

export class StarfolkHeader extends LitElement {
  static properties = {
    searchQuery: { type: String },
  };

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .header {
      width: 100%;
      max-width: 1268px;
      height: 100px;
      border-radius: 50px;
      border: 1px solid var(--color-border);
      padding: 24px 32px;
      gap: 32px;
      background: var(--color-white);
      box-shadow: 0px 8px 24px 0px rgba(0, 0, 0, 0.03);
      display: flex;
      align-items: center;
      margin: 0 auto;
      box-sizing: border-box;
    }

    .logo-section {
      display: flex;
      align-items: center;
      flex-shrink: 0;
      cursor: pointer;
    }

    .logo {
      height: 52px;
      width: auto;
    }

    .search-container {
      flex: 1;
      position: relative;
    }

    .search-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      pointer-events: none;
      z-index: 1;
    }

    .search-input {
      width: 100%;
      height: 48px;
      border-radius: 32px;
      border: 1px solid var(--color-border-light);
      padding: 8px 48px 8px 48px;
      background: var(--color-white);
      box-shadow: 0px 4px 16px 0px rgba(0, 0, 0, 0.02);
      font-family: var(--font-family-base);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-normal);
      line-height: 160%;
      letter-spacing: -0.03em;
      outline: none;
      box-sizing: border-box;
    }

    .search-input::-webkit-search-cancel-button {
      -webkit-appearance: none;
      appearance: none;
    }

    .clear-icon {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      cursor: pointer;
      z-index: 2;
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .clear-icon.visible {
      opacity: 1;
    }

    .search-input::placeholder {
      color: var(--color-text-muted);
      font-weight: var(--font-weight-normal);
    }

    .search-input:focus {
      border-color: var(--color-border);
      box-shadow: 0px 4px 16px 0px rgba(0, 0, 0, 0.05);
    }

    @media (max-width: 768px) {
      .header {
        border-radius: 24px;
        padding: 16px 24px;
        gap: 24px;
      }

      .logo {
        height: 40px;
      }
    }

    @media (max-width: 1300px) {
      .header {
        margin: 0 20px;
        max-width: calc(100% - 40px);
      }
    }
  `;

  constructor() {
    super();
  }

  render() {
    return html`
      <div class="header">
        <div class="logo-section" @click=${this._handleLogoClick}>
          <img src="/images/logo-tagline.svg" alt="StarFolk" class="logo" />
        </div>
        <div class="search-container">
          <svg
            class="search-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.7422 10.3439C12.5329 9.2673 13 7.9382 13 6.5C13 2.91015 10.0899 0 6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C7.93858 13 9.26801 12.5327 10.3448 11.7415L10.3439 11.7422C10.3734 11.7822 10.4062 11.8204 10.4424 11.8566L14.2929 15.7071C14.6834 16.0976 15.3166 16.0976 15.7071 15.7071C16.0976 15.3166 16.0976 14.6834 15.7071 14.2929L11.8566 10.4424C11.8204 10.4062 11.7822 10.3734 11.7422 10.3439ZM12 6.5C12 9.53757 9.53757 12 6.5 12C3.46243 12 1 9.53757 1 6.5C1 3.46243 3.46243 1 6.5 1C9.53757 1 12 3.46243 12 6.5Z"
              fill="#464343"
            />
          </svg>
          <input
            type="search"
            name="search"
            class="search-input"
            placeholder="Search for Star Wars characters"
            .value=${this.searchQuery}
            @input=${this._handleSearchInput}
            @keydown=${this._handleKeydown}
            aria-label="Search for Star Wars characters"
            role="searchbox"
          />
          <svg
            class="clear-icon ${this.searchQuery ? 'visible' : ''}"
            @click=${this._handleClear}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="8" cy="8" r="8" fill="#787474" />
            <path
              d="M10.5 5.5L5.5 10.5M5.5 5.5L10.5 10.5"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    `;
  }

  _handleSearchInput(e) {
    const query = e.target.value;
    this.dispatchEvent(
      new CustomEvent('search-input', {
        detail: { query },
        bubbles: true,
        composed: true,
      })
    );
  }

  _handleKeydown(e) {
    if (e.key === 'Enter') {
      this.dispatchEvent(
        new CustomEvent('search-submit', {
          detail: { query: e.target.value },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  _handleClear() {
    this.dispatchEvent(
      new CustomEvent('search-input', {
        detail: { query: '' },
        bubbles: true,
        composed: true,
      })
    );
  }

  _handleLogoClick() {
    this.dispatchEvent(
      new CustomEvent('logo-click', {
        bubbles: true,
        composed: true,
      })
    );
  }
}

customElements.define('starfolk-header', StarfolkHeader);
