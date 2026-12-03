Images used by the page. Replace a file and the build picks it up: each one
gets a content hash in its URL, so browsers fetch the new version immediately
rather than serving a cached copy.

| File              | Where it appears            | Shape  |
|-------------------|-----------------------------|--------|
| `hero.webp`       | hero background             | 3:2    |
| `g1.webp`         | gallery (large) + About     | 1:1    |
| `g2.webp`         | gallery                     | 4:5    |
| `g3.webp`         | gallery                     | 4:5    |
| `g4.webp`         | gallery                     | 4:5    |
| `g5.webp`         | gallery                     | 4:5    |
| `logo-cream.webp` | header and hero logo        | 1:1    |
| `products/*.webp` | the "La pachet" section     | 3:4    |

`hero.webp` is still an illustration: there is no wide photo of the interior
yet. Everything else is a real photo.

Alt text for each lives in `content/site.ts` under `images.alt` (gallery) and
on each entry in `products` (retail).

Drop new photos into `photos-inbox/` rather than here; they need cropping and
converting first.
