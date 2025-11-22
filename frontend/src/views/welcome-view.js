import { LitElement, html, css } from 'lit';
import '../components/core/title.js';
import '../components/core/subtitle.js';
import '../components/core/paragraph.js';
import '../components/core/list.js';
import '../components/core/container.js';

export class WelcomeView extends LitElement {
  static styles = css`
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
  `;

  render() {
    const features = [
      'Detailed profiles of characters across the saga',
      'Backgrounds, homeworlds, and key appearances',
      'Connections between stories, films, and series',
      'Fun facts and trivia that bring the galaxy to life',
    ];

    return html`
      <starfolk-container width="620px" direction="column" align="flex-start">
        <starfolk-title
          level="1"
          margin="0 0 20px 0"
          text="Welcome to StarFolk Wiki"
        ></starfolk-title>

        <starfolk-subtitle
          text="Step into a galaxy of heroes, villains, rebels, and rulers. StarFolk Wiki is your guide to the characters who shaped the Star Wars universe — from the legendary Jedi and Sith, to smugglers, droids, and everyone in between."
        >
        </starfolk-subtitle>

        <starfolk-paragraph text="Here you'll find:"></starfolk-paragraph>

        <starfolk-list .items=${features}></starfolk-list>

        <starfolk-paragraph
          text="Whether you're a long-time fan or just beginning your journey, StarFolk Wiki is the one place where every story, big or small, finds its place among the stars."
        >
        </starfolk-paragraph>

        <starfolk-paragraph text="So grab your lightsaber, choose your side, and start exploring!">
        </starfolk-paragraph>
      </starfolk-container>
    `;
  }

  _navigateToSearch() {
    this.dispatchEvent(
      new CustomEvent('navigate-to-search', {
        bubbles: true,
        composed: true,
      })
    );
  }
}

customElements.define('welcome-view', WelcomeView);
