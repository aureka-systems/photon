# Branding

Everything visible to users is called by the name in `brand.json`. The mark lives in `logo/mark.svg`.

```bash
cd branding
npm install
node apply.mjs
```

The script rewrites the logos, app icons, splash screens, colors and the small generated files in `web/`, `server/`
and `mobile/`. Commit the result: the Docker images and the apps are built from it and do not run the script.

`mark.svg` must keep three `<rect>` tiles filled by the gradients `a`, `b` and `c`, because the Android vector icon is
derived from them. A different kind of mark needs a change in `apply.mjs`.

## After merging an Immich release

Run the script again. It restores the logos that upstream may have changed, and it stops with an error if a file it
patches (`web/src/app.css`, `web/src/app.html`, Android `colors.xml`) no longer looks as expected.

New texts need no work. "Immich" in the translations is replaced when the web app is built (`web/brand-plugin.ts`) and
when the mobile translations are generated (`mobile/bin/apply_brand.dart`). New hard-coded names and links can be found
with `git grep -n "Immich\|immich.app" -- web/src server/src mobile/lib`.

## What keeps the name Immich

- Internal identifiers: `immich_*` cookies, `x-immich-*` headers, `IMMICH_*` variables, image, database and package names.
- The login callback `app.immich:///`, because the original Immich app still has to work with the server.
- Credits and license notices. The AGPL requires them, together with the link to our source code.
