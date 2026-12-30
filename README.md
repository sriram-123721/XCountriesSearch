# XCountriesSearch

A responsive country search app built with React and Vite. It loads country
names and flag images from the Crio countries API and filters the displayed
cards as you type.

## Run locally

```sh
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173/` by default. To create and
preview a production build:

```sh
npm run build
npm run preview
```

## Implementation, approach, and logic

- On mount, the app requests
  `https://countries-search-data-prod-812920491762.asia-south1.run.app/countries`.
- The response is checked for a successful HTTP status and the expected
  country-list shape (`common` name and `png` flag URL). Request or data errors
  are logged to the console and shown in the page.
- The search input is controlled by React state. A case-insensitive substring
  match on each country's common name filters the cards immediately; clearing
  the input restores the full list.
- Each matching country is rendered as a `.countryCard` with its flag image,
  accessible flag description, and country name. An empty search result displays
  a no-countries-found message.
- CSS Grid makes the cards wrap across screen sizes. The centered search bar,
  white background, bordered cards, square flags, and bold serif labels follow
  the supplied reference image.

## API

The app uses the public Crio countries endpoint directly from the browser.
Country data is not bundled in the project or persisted locally.
