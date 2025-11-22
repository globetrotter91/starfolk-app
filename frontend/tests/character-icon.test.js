import { describe, it, expect, beforeEach } from 'vitest';
import { StarfolkCharacterIcon } from '../src/components/core/character-icon.js';

describe('StarfolkCharacterIcon', () => {
  let element;

  beforeEach(() => {
    element = new StarfolkCharacterIcon();
    document.body.appendChild(element);
  });

  it('should render light icon by default', () => {
    expect(element.shadowRoot.querySelector('img').src).toContain('light.svg');
  });

  it('should render dark icon when image is dark', async () => {
    element.image = 'dark';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('img').alt).toBe('Character Icon Dark');
  });

  it('should apply size property', () => {
    element.size = '50px';
    element.updated();
    expect(element.style.width).toBe('50px');
    expect(element.style.height).toBe('50px');
  });

  it('should apply stroke color when provided', () => {
    element.strokeColor = '#ff0000';
    element.updated();
    expect(element.style.getPropertyValue('--stroke-color')).toBe('#ff0000');
  });

  it('should add has-stroke class when strokeColor is set', async () => {
    element.strokeColor = '#ff0000';
    await element.updateComplete;
    const container = element.shadowRoot.querySelector('.icon-container');
    expect(container.classList.contains('has-stroke')).toBe(true);
  });

  it('should not add has-stroke class when strokeColor is not set', () => {
    const container = element.shadowRoot.querySelector('.icon-container');
    expect(container.classList.contains('has-stroke')).toBe(false);
  });

  it('should have alt text for accessibility', () => {
    const img = element.shadowRoot.querySelector('img');
    expect(img.alt).toBe('Character Icon Light');
  });
});
