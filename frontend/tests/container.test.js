import { describe, it, expect, beforeEach } from 'vitest';
import { StarfolkContainer } from '../src/components/core/container.js';

describe('StarfolkContainer', () => {
  let element;

  beforeEach(() => {
    element = new StarfolkContainer();
    document.body.appendChild(element);
  });

  it('should render a slot', () => {
    element.innerHTML = '<div>test content</div>';
    expect(element.shadowRoot.querySelector('slot')).toBeTruthy();
  });

  it('should apply width property', () => {
    element.width = '200px';
    element.updated();
    expect(element.style.width).toBe('200px');
  });

  it('should apply height property', () => {
    element.height = '100px';
    element.updated();
    expect(element.style.height).toBe('100px');
  });

  it('should apply direction property', () => {
    element.direction = 'column';
    element.updated();
    expect(element.style.flexDirection).toBe('column');
  });

  it('should apply justify property', () => {
    element.justify = 'center';
    element.updated();
    expect(element.style.justifyContent).toBe('center');
  });

  it('should apply align property', () => {
    element.align = 'center';
    element.updated();
    expect(element.style.alignItems).toBe('center');
  });

  it('should apply gap property', () => {
    element.gap = '10px';
    element.updated();
    expect(element.style.gap).toBe('10px');
  });

  it('should apply padding property', () => {
    element.padding = '20px';
    element.updated();
    expect(element.style.padding).toBe('20px');
  });

  it('should apply wrap property', () => {
    element.wrap = true;
    element.updated();
    expect(element.style.flexWrap).toBe('wrap');
  });

  it('should not wrap by default', () => {
    element.updated();
    expect(element.style.flexWrap).toBe('nowrap');
  });
});
