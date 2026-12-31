# Releasing Ombri

The owner's steps, in order. Everything before them (build, checks, the four zips) is one command:

```sh
npm install
npm test
npm run release
```

`npm run release` writes four files to `releases/`:

| File | What it is | Where it goes |
| --- | --- | --- |
| `ombri-<version>.zip` | The built template, readme with its screenshots, changelog and licence | Attached to the GitHub release, for people who download |
| `ombri-<version>-site.zip` | The demo site alone, files at the top | Unzipped into the preview folder |
| `ombri-<version>-docs.zip` | The documentation site alone, docs pages at the top | Unzipped into the documentation folder |
| `ombri-<version>-source.zip` | The repository, in a folder named `ombri` | Pushed to GitHub (first time only) |

## 1. GitHub, the first time

Create an empty public repository named `ombri` under `bigintbd` (no README, licence or .gitignore: the source has them). Then:

```sh
unzip ombri-1.0.0-source.zip
cd ombri
git init -b main
git add .
git commit -m "Ombri 1.0.0"
git remote add origin https://github.com/bigintbd/ombri.git
git push -u origin main
```

## 2. Tag the release

```sh
git tag -a v1.0.0 -m "Ombri 1.0.0"
git push origin v1.0.0
```

On GitHub, open **Releases**, then **Draft a new release**, pick the tag `v1.0.0`, paste that version's section of `CHANGELOG.md`, attach `ombri-1.0.0.zip`, and publish. jsDelivr serves the tag at once: `https://cdn.jsdelivr.net/gh/bigintbd/ombri@v1.0.0/dist/css/ombri.min.css`.

## 3. The preview site

Unzip `ombri-<version>-site.zip` into the folder that serves `https://preview.bigintbd.com/ombri/`, replacing what is there. Every link is relative, so the demo and the docs work from that sub-folder. Over SSH:

```sh
scp ombri-1.0.0-site.zip USER@SERVER:/tmp/
ssh USER@SERVER 'rm -rf /PATH/TO/PREVIEW/ombri && mkdir -p /PATH/TO/PREVIEW/ombri && unzip -q /tmp/ombri-1.0.0-site.zip -d /PATH/TO/PREVIEW/ombri'
```

On cPanel or another file manager: upload the zip to the `ombri` folder and use Extract there. The server needs nothing beyond serving files, with `index.html` as the folder's default page.

## 3b. The documentation site

Unzip `ombri-<version>-docs.zip` into the folder that serves `https://documentation.bigintbd.com/ombri/`, replacing what is there. The docs pages sit at the top of that folder next to the styles, scripts and fonts they use, and their links to the template's pages open the live demo at `https://preview.bigintbd.com/ombri/`. The README, the template's footer, the issue form and `dist/llms.txt` all link to this address, which `package.json` names under `documentation`. Over SSH:

```sh
scp ombri-1.0.0-docs.zip USER@SERVER:/tmp/
ssh USER@SERVER 'rm -rf /PATH/TO/DOCS/ombri && mkdir -p /PATH/TO/DOCS/ombri && unzip -q /tmp/ombri-1.0.0-docs.zip -d /PATH/TO/DOCS/ombri'
```

## 4. npm (optional)

npm lets developers add Ombri to their own build with `npm install ombri`, compile its Sass with their own changes, and update with one command; it also feeds the `cdn.jsdelivr.net/npm/ombri` and `unpkg.com/ombri` addresses. Once you decide to publish:

```sh
npm view ombri                 # "404 Not Found" means the name is still free
npm login                      # the Big Integer npm account
# in package.json, delete the line  "private": true,
npm publish --access public
```

## Each later release

1. Raise `version` in `package.json`, the footer (`src/html/layout.html`, `src/html/layout-docs.html`) and give the top of `CHANGELOG.md` the new number and date. `npm run release` stops if the three disagree.
2. `npm test`, then `npm run release`.
3. Commit, tag (step 2), unzip the new site zip on the preview server (step 3) and the docs zip on the documentation server (step 3b), and `npm publish` if you publish there.
