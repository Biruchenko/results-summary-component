# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV).

## Overview

This is a simple card component built with Vite and React, where users can:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Screenshot of the Results summary component](./public/assets/screenshot.png)

### Links

- https://biruchenko.github.io/results-summary-component/

## My process

### Built with

- Semantic HTML5 markup
- Sass / SCSS
- Flexbox
- CSS Grid
- BEM methodology
- Mobile-first workflow
- Vite
- [React](https://reactjs.org/) - JS library

### What I learned

While building this component, I practiced:

- Mapping over local JSON data (`src/data.json`) to render category summary items dynamically.
- Structuring component styles with BEM so class names stay readable and predictable.
- Using CSS `clamp()` for fluid typography and spacing that scales between mobile and desktop breakpoints.
- Handling focus-visible and hover states on the Continue button, including a gradient overlay and `prefers-reduced-motion` support.
- Hiding the page title visually with `.sr-only` while keeping it available to screen readers.

## Acknowledgments

- Challenge by [Frontend Mentor](https://www.frontendmentor.io).
