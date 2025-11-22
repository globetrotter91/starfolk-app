import { describe, it, expect, beforeEach } from 'vitest';
import { StarfolkTitle } from '../src/components/core/title.js';
/* eslint-disable no-undef */
describe('StarfolkTitle', () => {
  let element;

  beforeEach(() => {
    element = new StarfolkTitle();
    document.body.appendChild(element);
  });

  it('should render h1 by default', async () => {
    element.text = 'Test Title';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('h1')).toBeTruthy();
    expect(element.shadowRoot.querySelector('h1').textContent).toBe('Test Title');
  });

  it('should render h2 for level 2', async () => {
    element.level = 2;
    element.text = 'Test Title';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('h2')).toBeTruthy();
  });

  it('should render h3 for level 3', async () => {
    element.level = 3;
    element.text = 'Test Title';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('h3')).toBeTruthy();
  });

  it('should render slot content when no text', async () => {
    element.innerHTML = '<span>Slot Content</span>';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('h1').innerHTML).toContain('<slot></slot>');
  });

  it('should apply gap property', () => {
    element.gap = '20px';
    element.updated();
    expect(element.style.gap).toBe('20px');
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
    element.padding = '10px';
    element.updated();
    expect(element.style.padding).toBe('10px');
  });

  it('should apply margin property', () => {
    element.margin = '5px';
    element.updated();
    expect(element.style.margin).toBe('5px');
  });
});
