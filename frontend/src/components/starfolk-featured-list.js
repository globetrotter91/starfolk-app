import { LitElement, html, css } from 'lit';
import './core/container.js';
import './core/paragraph.js';
import './core/character-icon.js';
import './core/loading-spinner.js';
import '../api.js';
import { apiService } from '../api.js';
import { hoverEffectStyles } from '../utils/hover-effect.js';

export class StarfolkFeaturedList extends LitElement {
  static properties = {
    characters: { type: Array },
    selectedCharacterId: { type: String },
    loading: { type: Boolean },
    error: { type: String },
  };

  static styles = [
    css`
      :host {
        display: block;
        flex-shrink: 0;
      }

      .featured-container {
        border-radius: 16px;
        border: 1px solid var(--color-border);
        background: var(--color-white);
        box-shadow: 0px 8px 24px 0px rgba(0, 0, 0, 0.03);
      }

      .featured-header {
        font-family: var(--font-family-base);
        font-weight: 400;
        font-style: Regular;
        font-size: 20px;
        line-height: 100%;
        color: #464343;
      }

      .character-list {
        flex: 1;
      }

      .character-item {
        border-radius: 8px;
        padding: var(--space-sm);
        background: var(--color-background);
        display: flex;
        align-items: center;
        gap: var(--space-md);
        cursor: pointer;
        transition: background-color var(--transition-fast);
        position: relative;
      }

      .character-item:hover {
        background: var(--color-surface-hover);
        cursor: pointer;
      }

      .character-item.active {
        background: var(--color-accent);
        color: white;
      }

      .character-item.active .character-name {
        color: white;
      }

      .character-name {
        font-family: var(--font-family-base);
        font-weight: var(--font-weight-normal);
        font-size: var(--font-size-lg);
        line-height: 100%;
        color: var(--color-text-primary);
        flex: 1;
      }

      .footer {
        margin-top: auto;
        padding-top: var(--space-lg);
        border-top: 1px solid var(--color-border);
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .footer-text {
        font-family: var(--font-family-base);
        font-weight: var(--font-weight-normal);
        font-size: var(--font-size-base);
        line-height: 100%;
        letter-spacing: -0.03em;
        color: var(--color-text-muted);
      }

      .footer-link {
        font-weight: var(--font-weight-semibold);
        font-size: var(--font-size-base);
        color: var(--color-accent);
        text-decoration: underline;
        text-decoration-style: solid;
        cursor: pointer;
      }

      @media (max-width: 768px) {
        :host {
          position: relative;
          top: auto;
          left: auto;
          margin: 20px 0;
        }

        .featured-container {
          width: 100%;
          max-width: 294px;
        }
      }
    `,
    hoverEffectStyles,
  ];

  constructor() {
    super();
    this.characters = [];
    this.selectedCharacterId = null;
    this.loading = true;
    this.error = null;

    // Bind mouse handler
    this._handleMouseMove = this._handleMouseMove.bind(this);
  }

  _handleMouseMove(event) {
    this.style.setProperty('--mouse-x', `${event.clientX}px`);
    this.style.setProperty('--mouse-y', `${event.clientY}px`);
  }

  async connectedCallback() {
    super.connectedCallback();
    await this.loadFeaturedCharacters();
    document.addEventListener('mousemove', this._handleMouseMove);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('mousemove', this._handleMouseMove);
  }

  async loadFeaturedCharacters() {
    try {
      this.loading = true;
      this.error = null;
      const characters = await apiService.getFeaturedCharacters();
      this.characters = characters;
    } catch (error) {
      console.error('Failed to load featured characters:', error);
      this.error = 'Failed to load characters';
    } finally {
      this.loading = false;
    }
  }
  render() {
    if (this.loading) {
      return html`
        <starfolk-container
          width="294px"
          height="330px"
          direction="column"
          justify="center"
          align="center"
          padding="16px"
          class="featured-container"
        >
          <starfolk-loading-spinner size="32px"></starfolk-loading-spinner>
          <starfolk-paragraph text="Loading featured characters..."></starfolk-paragraph>
        </starfolk-container>
      `;
    }

    if (this.error) {
      return html`
        <starfolk-container
          width="294px"
          height="330px"
          direction="column"
          justify="center"
          align="center"
          padding="16px"
          class="featured-container"
        >
          <div>Error: ${this.error}</div>
        </starfolk-container>
      `;
    }

    return html`
      <starfolk-container
        width="294px"
        height="330px"
        direction="column"
        justify="space-between"
        padding="16px"
        class="featured-container"
      >
        <starfolk-container direction="column" gap="24px">
          <div class="featured-header">Featured Characters:</div>
          <starfolk-container direction="column" gap="12px" class="character-list">
            ${this.characters.map(
              (character) => html`
                <div
                  class="character-item hover-item ${this.selectedCharacterId === character.id
                    ? 'active'
                    : ''}"
                  @click=${() => this._selectCharacter(character)}
                  role="button"
                  tabindex="0"
                  aria-label="View details for ${character.name}"
                  @keydown=${(e) => e.key === 'Enter' && this._selectCharacter(character)}
                >
                  <starfolk-character-icon
                    image="${character.image || 'light'}"
                    size="24px"
                    strokeColor="${this.selectedCharacterId === character.id ? 'white' : ''}"
                  ></starfolk-character-icon>
                  <div class="character-name">${character.name}</div>
                  <starfolk-hover-pointer .visible=${this.hoveredCharacterId === character.id}>
                  </starfolk-hover-pointer>
                </div>
              `
            )}
          </starfolk-container>
        </starfolk-container>

        <div class="footer">
          <span class="footer-text"
            >2025 Star Wardens LTD. | <a class="footer-link">About us</a></span
          >
        </div>
      </starfolk-container>
    `;
  }

  _selectCharacter(character) {
    this.dispatchEvent(
      new CustomEvent('character-select', {
        detail: { character },
        bubbles: true,
        composed: true,
      })
    );
  }
}

customElements.define('starfolk-featured-list', StarfolkFeaturedList);
