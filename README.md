# Movie365

Movie365 is a movie discovery app built with React, Vite, Tailwind CSS, and The
Movie Database (TMDb) API. Browse popular movies, search titles, view details,
watch available trailers, and find similar movies.

## Run locally

```sh
npm install
npm run dev
```

## Validate

```sh
npm run lint
npm run build
```

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` configures Pages,
builds, and publishes the app when changes are pushed to `master`.
To deploy manually, run **Deploy to GitHub Pages** from the repository’s
Actions tab.

After the workflow completes, the demo is available at
https://odeyemistephen-cloud.github.io/Movie365/.

Movie data and images are provided by
[TMDb](https://www.themoviedb.org/). Movie365 is not endorsed or certified by
TMDb.
