# [Diana Moses Gomez](https://dianagomez.org/)

Diana’s story, Moses Pecan Farm, the family, the water district, a map of Quemado Valley and the bibliography each have a page under `src/pages/`. The cover is `src/pages/index.astro`. The individual stories use `src/Story.astro`. The shared navigation and source notes come from `src/records.js`.

## Development

Use the versions in `.nvmrc` and `package.json`. Install the locked dependencies with `npm ci`. Run `npm run dev` for editing, or `npm run build` and `npm run preview` to inspect the production pages. No map keys, remote fonts or external scripts are needed.

The old `about-me` links point to the profile. Links to the mentoring, Quemado and records sections of the previous site continue to work.

## Sources

The [bibliography](src/pages/sources.astro) distinguishes family accounts from published sources. Preserve Deania’s name when discussing the teachers McCall thanked in *Under the Mesquite*. McCall’s account of the graduation present uses only “Ms. Moses.”

The apple and book come from Diana’s original site. The fonts and their licenses are in `public/fonts/`. The orchard illustration in `public/grove.webp` was drawn on a 2400 × 800 canvas using [this drawing script](scripts/orchard.js). It illustrates the rows of trees and an irrigation ditch without marking a private parcel.

The two public-domain botanical plates are [a pecan branch from Michaux’s atlas](https://commons.wikimedia.org/wiki/File:NAS-032f_Carya_illinoinensis.png) and [pecans by Ellen Isham Schutt](https://commons.wikimedia.org/wiki/File:Ellen-Schutt-pecans.jpg). U.S. Department of Agriculture Pomological Watercolor Collection. Special Collections, National Agricultural Library, Beltsville, MD 20705.

## Maps

The SVGs use simplified 2025 U.S. Census Bureau TIGER/Line geometry. Waterways are wider than scale. The family calls First Street Amelia Road. Maverick County uses Amelia Street and First Street for the same road in its [July 2023 agenda](https://co.maverick.tx.us/agendas/2023-07-31-special).

* [Maverick County edges](https://www2.census.gov/geo/tiger/TIGER2025/EDGES/tl_2025_48323_edges.zip)
* [Harris County roads](https://www2.census.gov/geo/tiger/TIGER2025/ROADS/tl_2025_48201_roads.zip)
* [Harris County water](https://www2.census.gov/geo/tiger/TIGER2025/AREAWATER/tl_2025_48201_areawater.zip)

## Publishing

GitHub Actions builds pull requests against `web`. A push to `web` or a manual run on that branch publishes `dist/` to GitHub Pages. The domain is in `public/CNAME`. Review the SVGO overrides when updating Astro.
