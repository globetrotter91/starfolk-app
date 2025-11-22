import { LitElement, html, css } from 'lit';
import '../components/core/title.js';
import '../components/core/paragraph.js';
import '../components/core/list.js';
import '../components/core/loading-spinner.js';
import '../components/starfolk-character-info.js';
import { apiService } from '../api.js';

export class DetailView extends LitElement {
  static properties = {
    character: { type: Object },
    characterId: { type: String },
    loading: { type: Boolean },
  };

  static styles = css`
    :host {
      display: flex;
      width: 943px;
      margin-left: auto;
      padding: 8px;
      justify-content: start;
      gap: 24px;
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
  `;

  constructor() {
    super();
    this.character = null;
    this.characterId = null;
    this.loading = false;
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has('characterId') && this.characterId) {
      this._loadCharacter();
    }
  }

  async _loadCharacter() {
    if (!this.characterId) return;

    try {
      this.loading = true;
      this.character = await apiService.getCharacter(this.characterId);
    } catch (error) {
      console.error('Error loading character:', error);
      this.character = null;
    } finally {
      this.loading = false;
    }
  }

  render() {
    if (this.loading) {
      return html`
        <starfolk-container width="620px" direction="column" align="center" gap="var(--space-md)">
          <starfolk-loading-spinner size="48px"></starfolk-loading-spinner>
          <starfolk-paragraph text="Loading character details..."></starfolk-paragraph>
        </starfolk-container>
      `;
    }

    if (!this.character) {
      return html`
        <starfolk-container width="620px" direction="column" align="flex-start" gap="8px">
          <starfolk-paragraph text="Character not found."></starfolk-paragraph>
        </starfolk-container>
      `;
    }

    return html`
      <starfolk-container width="620px" direction="column" align="flex-start">
        <starfolk-title gap="20px" level="1" .text=${this.character.name}></starfolk-title>

        ${this.character.summary
          ? html`
              <starfolk-paragraph
                gap="16px"
                margin="0 0 16px 0"
                .text=${this.character.summary}
              ></starfolk-paragraph>
            `
          : ''}
        ${this.character.biography
          ? html`
              <starfolk-paragraph
                margin="0 0 16px 0"
                gap="16px"
                .text=${this.character.biography}
              ></starfolk-paragraph>
            `
          : ''}
        ${this.character.core_traits && this.character.core_traits.length > 0
          ? html`
              <starfolk-container direction="column" align="flex-start" gap="8px">
                <starfolk-title
                  margin="0 0 12px 0"
                  gap="12px"
                  level="3"
                  text="Core Traits"
                ></starfolk-title>
                <starfolk-list .items=${this.character.core_traits}></starfolk-list>
              </starfolk-container>
            `
          : ''}
        ${this.character.key_moments && this.character.key_moments.length > 0
          ? html`
              <starfolk-container direction="column" align="flex-start" gap="8px">
                <starfolk-title
                  level="3"
                  margin="0 0 12px 0"
                  gap="12px"
                  text="Key Moments in ${this.character.gender === 'Female'
                    ? 'Her'
                    : this.character.gender === 'Male'
                      ? 'His'
                      : 'Their'} Journey"
                ></starfolk-title>
                <starfolk-list .items=${this.character.key_moments}></starfolk-list>
              </starfolk-container>
            `
          : ''}
        ${this.character.relationships && this.character.relationships.length > 0
          ? html`
              <starfolk-container direction="column" align="flex-start" gap="8px">
                <starfolk-title
                  level="3"
                  margin="0 0 12px 0"
                  gap="12px"
                  text="Important Relationships"
                ></starfolk-title>
                <starfolk-list
                  .items=${this.character.relationships.map(
                    (rel) => `${rel.name}: ${rel.description}`
                  )}
                ></starfolk-list>
              </starfolk-container>
            `
          : ''}
        ${this.character.additional_desc && this.character.additional_desc.length > 0
          ? this.character.additional_desc.map(
              (desc) => html`
                <starfolk-paragraph
                  margin="0 0 12px 0"
                  gap="12px"
                  .text=${desc}
                ></starfolk-paragraph>
              `
            )
          : ''}
      </starfolk-container>

      <starfolk-container width="293px" direction="column" align="center" gap="24px" padding="16px">
        <starfolk-character-info .character=${this.character}></starfolk-character-info>
      </starfolk-container>
    `;
  }
}

customElements.define('detail-view', DetailView);
