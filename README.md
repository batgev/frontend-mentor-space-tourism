# Space Tourism Website

This is a React/Vite implementation of the Frontend Mentor "Space tourism multipage website" challenge. The project includes a responsive multi-page user interface for Home, Destination, Crew, and Technology screens.

## Project overview

The application is built with React and Tailwind-style utility classes, and uses `react-router-dom` for page navigation. It renders responsive desktop and mobile layouts using the provided space tourism assets.

### Features

- Responsive landing page layout with hero content and navigation
- Destination page with selectable planet tabs and updated stats
- Crew page with interactive crew selection controls
- Technology page with desktop/mobile image swapping and number selectors
- Mobile sidebar navigation for small screens

## Getting started

### Install dependencies

```bash
npm install
```

### Run the project locally

```bash
npm run dev
```

Open the local development URL shown in the terminal to preview the site.

### Build for production

```bash
npm run build
```

## Technology stack

- React
- Vite
- React Router DOM
- Tailwind-like utility classes via inline class names
- JavaScript (JSX)

## Notes

- Images and backgrounds are loaded from `public/assets`
- The header navigation is implemented in `src/components/Header.jsx`
- Each page is in `src/Pages/` and uses local component state to switch content

## Project structure

- `src/main.jsx` — app entry point
- `src/App.jsx` — router container and layout wrapper
- `src/components/Header.jsx` — navigation bar and mobile menu
- `src/Pages/LandingPage.jsx` — home page
- `src/Pages/DestinationPage.jsx` — destination selection page
- `src/Pages/Crew.jsx` — crew selection page
- `src/Pages/Technologies.jsx` — technology page

## Known issues / next steps

- Verify all image file paths and responsive backgrounds match the final design
- Adjust spacing and typography to more closely match the Figma layout
- Add screenshot and live demo links when the project is deployed

## Author

 [@batgev](https://www.github.com/batgev)

## Acknowledgments

- Built from the Frontend Mentor Space Tourism Website challenge
- Based on the project structure and assets included in this workspace
