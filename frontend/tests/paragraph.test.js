/* eslint-disable no-undef */
import { describe, it, expect, beforeEach } from 'vitest';
import { StarfolkParagraph } from '../src/components/core/paragraph.js';

describe('StarfolkParagraph', () => {
  let element;

  beforeEach(() => {
    element = new StarfolkParagraph();
    document.body.appendChild(element);
  });

  it('should render text content', async () => {
    element.text = 'Test paragraph';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('p').textContent).toBe('Test paragraph');
  });

  it('should render slot content when no text', async () => {
    element.innerHTML = '<span>Slot Content</span>';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('p').innerHTML).toContain('<slot></slot>');
  });

  it('should truncate text when maxCharacters is set', async () => {
    element.text = 'This is a very long paragraph that should be truncated';
    element.maxCharacters = 20;
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('p').textContent).toBe('This is a very long ...');
  });

  it('should not truncate when text is shorter than maxCharacters', async () => {
    element.text = 'Short text';
    element.maxCharacters = 20;
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('p').textContent).toBe('Short text');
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
