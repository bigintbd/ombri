# Fonts

Ombri bundles two variable fonts, latin subset only, in `src/fonts/`. Both are under the SIL Open Font License 1.1; the licence texts sit beside them.

| File | Font | Axes kept | Size |
| --- | --- | --- | --- |
| `roboto-flex-latin.woff2` | Roboto Flex | `opsz` 14–144, `wdth` 60–112, `wght` 400–900 | about 97 KB |
| `geist-mono-latin.woff2` | Geist Mono | `wght` 100–900 | about 23 KB |

The build copies them to `dist/fonts/`; `src/scss/base/_fonts.scss` declares them with `font-display: swap`.

## Where they came from

Both start from the latin `.woff2` files in the npm packages `@fontsource-variable/roboto-flex` and `@fontsource-variable/geist-mono`. Geist Mono is used as published. Roboto Flex ships with thirteen axes; Ombri uses three, so the others were pinned to their defaults with fontTools, which took the file from 326 KB to 195 KB:

```sh
pip install fonttools brotli
fonttools varLib.instancer roboto-flex-latin-full-normal.woff2 \
  GRAD=0 slnt=0 XOPQ=96 XTRA=468 YOPQ=79 YTAS=750 YTDE=-203 YTFI=738 YTLC=514 YTUC=712 \
  --output roboto-flex-latin.woff2 --flavor woff2
```

The pinned values are Roboto Flex's own defaults, so text looks exactly as it does with the full font.

Then each kept axis was cut to the range Ombri uses: optical size 14 to 144, width 60 to 112 and weight 400 to 900. That took the file to 97 KB. Inside those ranges the font draws exactly as before (a side-by-side render of every weight, size and width Ombri uses differs only in edge smoothing, by at most 12 of 255 levels).

```sh
fonttools varLib.instancer roboto-flex-latin.woff2 opsz=14:144 wght=400:900 \
  --output roboto-flex-slim.ttf
python3 -c "from fontTools.ttLib import TTFont; f = TTFont('roboto-flex-slim.ttf'); f.flavor = 'woff2'; f.save('roboto-flex-latin.woff2')"
```

Why those ends:

- **Optical size starts at 14**, the font's own default. The body pins `"opsz" 14`, so small text is drawn at 14 everywhere; keeping anything under 14 costs about 30 KB for no visible change.
- **Weight starts at 400.** Nothing in Ombri is lighter. A lighter weight you add, such as Bootstrap's `fw-light`, shows at 400; to get thin weights back, run the first step only.
- **Width keeps 60 to 112**, because page titles widen from 60 to 112 as they appear.

The `@font-face` in `_fonts.scss` declares the same ranges (`font-weight: 400 900`). Bangla and Arabic aren't in this file: they use the system's fonts through `unicode-range`, so slimming it changes nothing for them.

## Adding another script

1. Take the subset you need from the same packages (for example `roboto-flex-cyrillic-full-normal.woff2`) and pin the same axes as above.
2. Copy it into `src/fonts/`.
3. Add an `@font-face` in `_fonts.scss` with the same `font-family` and that subset's `unicode-range` (fontsource lists the range in its CSS files). The browser then downloads it only for pages that use those characters.
