import { css } from 'lit';
/**
 * Common CSS for hover effect
 * Use this in your component's static styles
 */
export const hoverEffectStyles = css`
  .hover-item:hover::after {
    content: '';
    position: fixed;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px dashed #ff2d55;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-20px, -30px);
    left: var(--mouse-x, 0);
    top: var(--mouse-y, 0);
  }
`;
