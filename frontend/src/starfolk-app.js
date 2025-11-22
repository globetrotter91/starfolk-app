import { LitElement, html, css } from 'lit';
import './components/starfolk-header.js';
import './components/starfolk-featured-list.js';
import './views/welcome-view.js';
import './views/search-view.js';
import './views/detail-view.js';

export class StarfolkApp extends LitElement {
  static properties = {
    selectedCharacterId: { type: String },
    searchQuery: { type: String },
  };

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      width: 100%;
      background-color: #f9f7f7;
      background-image: url('/images/bg-top-left.png');
      background-repeat: no-repeat;
      position: relative;
    }

    .container {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      padding: 20px;
    }

    .content-layout {
      display: flex;
      gap: 20px;
      margin-top: 70px;
      align-items: flex-start;
    }

    .main-content {
      flex: 1;
      display: flex;
      justify-content: flex-end;
    }
  `;

  constructor() {
    super();
    this.selectedCharacterId = null;
    this.searchQuery = '';
  }

  render() {
    return html`
      <div class="container">
        <starfolk-header
          .searchQuery=${this.searchQuery}
          @search-input=${this._handleSearchInput}
          @search-submit=${this._handleSearchSubmit}
          @logo-click=${this._handleLogoClick}
        >
        </starfolk-header>
        <div class="content-layout">
          <starfolk-featured-list
            .selectedCharacterId=${this.selectedCharacterId}
            @character-select=${this._handleCharacterSelect}
          ></starfolk-featured-list>
          <div class="main-content">${this._renderCurrentView()}</div>
        </div>
      </div>
    `;
  }

  _renderCurrentView() {
    // Show detail view if character is selected
    if (this.selectedCharacterId) {
      return html` <detail-view .characterId=${this.selectedCharacterId}> </detail-view> `;
    }
    // Show search view if there's a search query
    if (this.searchQuery?.trim()) {
      return html`
        <search-view
          .searchQuery=${this.searchQuery}
          @character-select=${this._handleCharacterSelect}
        >
        </search-view>
      `;
    }
    // Default to welcome view
    return html`<welcome-view></welcome-view>`;
  }

  _handleSearchInput(e) {
    this.searchQuery = e.detail.query;
    // Clear selection when user starts typing
    if (e.detail.query.trim()) {
      this.selectedCharacterId = null;
    }
  }

  _handleSearchSubmit(e) {
    this.selectedCharacterId = null;
    // searchQuery already set by search-input handler
  }

  _handleCharacterSelect(e) {
    this.selectedCharacterId = e.detail.character.id;
    this.searchQuery = ''; // Clear search when character is selected
    // Character selection always shows detail view
  }

  _handleLogoClick() {
    this.selectedCharacterId = null;
    this.searchQuery = '';
  }
}

customElements.define('starfolk-app', StarfolkApp);
