import { describe, it, expect, beforeEach } from 'vitest';
import { StarfolkSubtitle } from '../src/components/core/subtitle.js';

describe('StarfolkSubtitle', () => {
  let element;

  beforeEach(() => {
    element = new StarfolkSubtitle();
    document.body.appendChild(element);
  });

  it('should render text content', async () => {
    element.text = 'Test subtitle';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('.subtitle').textContent).toBe('Test subtitle');
  });

  it('should render slot content when no text', async () => {
    element.innerHTML = '<span>Slot Content</span>';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('.subtitle').innerHTML).toContain('<slot></slot>');
  });

  it('should apply gap property', () => {
    element.gap = '10px';
    element.updated();
    expect(element.style.gap).toBe('10px');
  });

  it('should apply align property', () => {
    element.align = 'center';
    element.updated();
    expect(element.style.alignItems).toBe('center');
  });

  it('should apply justify property', () => {
    element.justify = 'center';
    element.updated();
    expect(element.style.justifyContent).toBe('center');
  });

  it('should apply padding property', () => {
    element.padding = '5px';
    element.updated();
    expect(element.style.padding).toBe('5px');
  });

  it('should apply margin property', () => {
    element.margin = '10px';
    element.updated();
    expect(element.style.margin).toBe('10px');
  });
});
