import { describe, it, expect, beforeEach } from 'vitest';
import { StarfolkList } from '../src/components/core/list.js';

describe('StarfolkList', () => {
  let element;

  beforeEach(() => {
    element = new StarfolkList();
    document.body.appendChild(element);
  });

  it('should render unordered list by default', async () => {
    element.items = ['Item 1', 'Item 2'];
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('ul')).toBeTruthy();
    expect(element.shadowRoot.querySelectorAll('li')).toHaveLength(2);
  });

  it('should render ordered list when ordered is true', async () => {
    element.ordered = true;
    element.items = ['Item 1', 'Item 2'];
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('ol')).toBeTruthy();
  });

  it('should render string items', async () => {
    element.items = ['First item', 'Second item'];
    await element.updateComplete;
    const items = element.shadowRoot.querySelectorAll('li');
    expect(items[0].textContent.trim()).toBe('First item');
    expect(items[1].textContent.trim()).toBe('Second item');
  });

  it('should render object items with text property', async () => {
    element.items = [{ text: 'Item 1' }, { text: 'Item 2' }];
    await element.updateComplete;
    const items = element.shadowRoot.querySelectorAll('li');
    expect(items[0].textContent.trim()).toBe('Item 1');
    expect(items[1].textContent.trim()).toBe('Item 2');
  });

  it('should render object items with name property', async () => {
    element.items = [{ name: 'Item 1' }, { name: 'Item 2' }];
    await element.updateComplete;
    const items = element.shadowRoot.querySelectorAll('li');
    expect(items[0].textContent.trim()).toBe('Item 1');
    expect(items[1].textContent.trim()).toBe('Item 2');
  });

  it('should render slot content', async () => {
    element.innerHTML = '<li>Slot item</li>';
    await element.updateComplete;
    expect(element.shadowRoot.querySelector('slot')).toBeTruthy();
  });

  it('should dispatch item-click event when clickable and item is clicked', async () => {
    element.clickable = true;
    element.items = ['Item 1', 'Item 2'];
    await element.updateComplete;

    let dispatchedEvent;

    element.addEventListener('item-click', (e) => {
      dispatchedEvent = e;
    });

    const li = element.shadowRoot.querySelector('li');
    li.click();

    expect(dispatchedEvent).toBeDefined();
    expect(dispatchedEvent.detail.item).toBe('Item 1');
    expect(dispatchedEvent.detail.index).toBe(0);
  });

  it('should apply gap property', () => {
    element.gap = '12px';
    element.updated();
    expect(element.style.gap).toBe('12px');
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
