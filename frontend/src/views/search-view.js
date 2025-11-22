import { LitElement, html, css } from 'lit';
import '../components/core/title.js';
import '../components/core/subtitle.js';
import '../components/core/paragraph.js';
import '../components/core/list.js';
import '../components/core/container.js';
import '../components/core/loading-spinner.js';
import { hoverEffectStyles } from '../utils/hover-effect.js';
import { apiService } from '../api.js';

export class SearchView extends LitElement {
  static properties = {
    searchQuery: { type: String },
    characters: { type: Array },
    loading: { type: Boolean },
    error: { type: String },
  };

  static styles = [
    css`
      :host {
        display: flex;
        width: 943px;
        margin-left: auto;
        padding: 8px;
        justify-content: center;
      }

      @media (max-width: 1400px) {
        :host {
          width: 100%;
          margin-left: 20px;
          margin-right: 20px;
        }
      }

      @media (max-width: 768px) {
        :host {
          margin-left: 0;
          padding: 20px;
        }
      }

      .character-item {
        cursor: pointer;
        transition: background var(--transition-fast);
        border-bottom: 1px solid var(--color-border);
      }

      .character-item:hover {
        background: var(--color-surface-hover);
        cursor: pointer;
      }
    `,
    hoverEffectStyles,
  ];

  constructor() {
    super();
    this.characters = [];
    this.loading = false;
    this.error = null;
    this._searchTimeout = null;

    // Bind mouse handler
    this._handleMouseMove = this._handleMouseMove.bind(this);
  }

  _handleMouseMove(event) {
    this.style.setProperty('--mouse-x', `${event.clientX}px`);
    this.style.setProperty('--mouse-y', `${event.clientY}px`);
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('mousemove', this._handleMouseMove);
    // Search immediately with the provided query
    if (this.searchQuery?.trim()) {
      this._searchCharacters(this.searchQuery);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('mousemove', this._handleMouseMove);
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has('searchQuery')) {
      if (this._searchTimeout) {
        clearTimeout(this._searchTimeout);
      }
      // Search immediately when searchQuery prop changes
      if (this.searchQuery?.trim()) {
        this._searchTimeout = setTimeout(() => {
          this._searchCharacters(this.searchQuery);
        }, 400);
      }
    }
  }

  async _searchCharacters(query) {
    try {
      this.loading = true;
      this.error = null;
      const response = await apiService.searchCharacters(query);
      this.characters = response.results;
    } catch (error) {
      console.error('Error searching characters:', error);
      this.error = 'Failed to search characters. Please check if the server is running.';
    } finally {
      this.loading = false;
    }
  }

  render() {
    return html`
      <starfolk-container width="620px" direction="column" align="flex-start">
        ${this.loading
          ? html`
              <starfolk-container direction="column" align="center" gap="var(--space-md)">
                <starfolk-loading-spinner size="32px"></starfolk-loading-spinner>
                <starfolk-paragraph text="Loading characters..."></starfolk-paragraph>
              </starfolk-container>
            `
          : ''}
        ${this.error ? html`<starfolk-paragraph .text=${this.error}></starfolk-paragraph>` : ''}
        ${!this.loading && !this.error && this.characters.length === 0
          ? html`<starfolk-paragraph
              text="No characters found. Try a different search term."
            ></starfolk-paragraph>`
          : ''}
        ${!this.loading && !this.error && this.characters.length > 0
          ? html`
              ${this.characters.map(
                (character) => html`
                  <starfolk-container
                    class="character-item hover-item"
                    direction="row"
                    align="center"
                    gap="12px"
                    padding="0px"
                    @click=${() => this._selectCharacter(character)}
                    role="button"
                    tabindex="0"
                    aria-label="View details for ${character.name}"
                    @keydown=${(e) => e.key === 'Enter' && this._selectCharacter(character)}
                  >
                    <starfolk-character-icon
                      image="${character.image || 'light'}"
                      size="62px"
                    ></starfolk-character-icon>

                    <starfolk-container direction="column" align="flex-start" gap="4px">
                      <starfolk-title
                        margin="8px 0px 12px 0px"
                        level="3"
                        .text=${character.name}
                      ></starfolk-title>
                      <starfolk-paragraph
                        .text=${'Born: ' + character.birth_year + '. ' + character.summary ||
                        'No summary available.'}
                        maxCharacters="160"
                      ></starfolk-paragraph>
                    </starfolk-container>
                  </starfolk-container>
                `
              )}
            `
          : ''}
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

customElements.define('search-view', SearchView);
