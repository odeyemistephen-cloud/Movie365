# Movie365

Movie discovery application built with React, Vite, and Tailwind CSS. Browse popular titles, search by name, open movie details, and explore available trailers and similar films using data from TMDb.

**Live demo:** [movie365-psi.vercel.app](https://movie365-psi.vercel.app/)  
**Repository:** [odeyemistephen-cloud/Movie365](https://github.com/odeyemistephen-cloud/Movie365)

## Screenshot

![Movie365 live homepage with movie search and popular titles](movie365-home.jpg)

> The current deployed interface displays the MovieTube brand.

## Features

- Browse popular movies with paginated results.
- Search the catalogue by title.
- Open movie detail pages with release year, overview, poster, and backdrop.
- Watch a YouTube trailer when one is available.
- Discover similar movies from a detail page.
- Use the responsive interface and light/dark theme toggle.

## Technologies

- React and React Router
- Vite
- Tailwind CSS
- The Movie Database (TMDb) API
- Remix Icon React

## Run Locally

You need Node.js and npm installed.

```sh
git clone https://github.com/odeyemistephen-cloud/Movie365.git
cd Movie365
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Validation

```sh
npm run lint
npm run build
```

## Deployment

The current live demo is hosted on Vercel: [movie365-psi.vercel.app](https://movie365-psi.vercel.app/).

A GitHub Actions workflow for GitHub Pages is included in `.github/workflows/deploy.yml`.

## Data Attribution

Movie metadata and images are provided by [TMDb](https://www.themoviedb.org/). Movie365 is not endorsed or certified by TMDb.
