import { LitElement, html, css } from 'lit';
import './core/container.js';
import './core/title.js';
import './core/paragraph.js';
import './core/character-icon.js';

export class StarfolkCharacterInfo extends LitElement {
  static properties = {
    character: { type: Object },
  };

  static styles = css`
    :host {
      display: block;
      flex-shrink: 0;
      background: #ffffff;
      border: 1px solid var(--color-border);
      box-shadow: 0px 8px 24px 0px rgba(0, 0, 0, 0.03);
      border-radius: 16px;
      height: auto;
    }

    .info-row {
      width: 100%;
      padding: var(--space-xs) 0;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      text-align: left;
      font-family: var(--font-family-base);
      font-weight: var(--font-weight-semibold);
      font-size: var(--font-size-base);
      line-height: 100%;
      letter-spacing: -0.03em;
      color: var(--color-text-muted);
      margin-top: var(--space-sm);
    }

    .info-text {
      font-family: var(--font-family-base);
      font-weight: var(--font-weight-normal);
      font-size: var(--font-size-base);
      line-height: 100%;
      letter-spacing: -0.03em;
      color: var(--color-text-primary);
      margin: var(--space-xs) 0px;
    }
  `;

  constructor() {
    super();
    this.character = null;
  }

  render() {
    if (!this.character) {
      return html`
        <starfolk-container
          width="293px"
          height="632px"
          direction="column"
          align="center"
          gap="24px"
          padding="16px"
        >
          <starfolk-paragraph text="Select a character"></starfolk-paragraph>
        </starfolk-container>
      `;
    }

    return html`
      <starfolk-container direction="column" align="flex-start" gap="24px" padding="16px">
        <starfolk-container
          width="261px"
          height="282px"
          direction="column"
          align="center"
          justify="center"
          padding="32px"
          style="background: var(--color-background); border-radius: 8px;"
        >
          <starfolk-character-icon
            image="${this.character.image || 'light'}"
            size="218px"
          ></starfolk-character-icon>
        </starfolk-container>

        <starfolk-container direction="column" align="flex-start"  style="flex: 1;">
          <div class="info-row">Name:</div>
          <div class="info-text">${this.character.name || 'Unknown'}</div>
          <div class="info-row">Gender:</div>
          <div class="info-text">${this.character.gender || 'Unknown'}</div>

          <div class="info-row">Homeworld:</div>
          <div class="info-text">${this.character.homeworld || 'Unknown'}</div>

          <div class="info-row">Films:</div>
          <starfolk-container direction="column" align="flex-start" gap="4px">
            ${
              this.character.films && this.character.films.length > 0
                ? this.character.films.map((film) => html`<div class="info-text">${film}</div>`)
                : html`<div class="info-text">None</div>`
            }
              </starfolk-container>
          </div>
        </starfolk-container>
      </starfolk-container>
    `;
  }
}

customElements.define('starfolk-character-info', StarfolkCharacterInfo);
