import { css } from 'lit';

export const resetStyles = css`
  /* Component-level reset for Shadow DOM */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* Reset default element styles */
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0;
    padding: 0;
    font-weight: inherit;
    font-size: inherit;
    line-height: inherit;
  }

  p {
    margin: 0;
    padding: 0;
  }

  ul,
  ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    margin: 0;
    padding: 0;
  }

  button {
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    cursor: pointer;
  }

  input,
  select,
  textarea {
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    outline: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  div,
  span {
    margin: 0;
    padding: 0;
  }

  /* Remove default focus styles - add your own as needed */
  :focus {
    outline: none;
  }
`;
