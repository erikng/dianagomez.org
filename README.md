# [dianagomez.org](https://dianagomez.org/)

## Local development

Use the Node version in `.nvmrc` and the npm version listed under `packageManager` in `package.json`.
Run `npm ci` and `npm run dev` to start Astro. To test a production build, run
`npm run build` followed by `npm run preview`.

## Publishing

GitHub Actions builds pull requests against `web`. A push to `web` or a manual run
on that branch publishes `dist/` to GitHub Pages. The domain is in `public/CNAME`.

Check the `css-select` and `css-what` overrides for SVGO when updating Astro.
The fonts and their licenses are in `public/fonts/`.

The apple and book come from the original site. The page links to Diana’s
2025 comments on House Bill 74 and to the Pasadena ISD records.

## Maps

The two SVGs use simplified 2025 U.S. Census Bureau TIGER/Line data.
Waterways are wider than scale. The markers show the towns, using USGS
GNIS coordinates for [Quemado](https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/1365897)
and [Pasadena](https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/1343631).

* [Maverick County edges](https://www2.census.gov/geo/tiger/TIGER2025/EDGES/tl_2025_48323_edges.zip)
* [Harris County roads](https://www2.census.gov/geo/tiger/TIGER2025/ROADS/tl_2025_48201_roads.zip)
* [Harris County water](https://www2.census.gov/geo/tiger/TIGER2025/AREAWATER/tl_2025_48201_areawater.zip)
