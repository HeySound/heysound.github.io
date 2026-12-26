# [HeySound for Mac](https://heysound.github.io/)

The bilingual home of [HeyBuds](https://github.com/abaichuan1017/HeyBuds), [HeySpeaker](https://github.com/abaichuan1017/HeyBuds/tree/heyspeaker/Speaker) and [HeySound Helper](https://heysound.github.io/#heysoundhelper).

[中文官网](https://heysound.github.io/?lang=zh) · [English](https://heysound.github.io/?lang=en) · [Device lookup](https://heysound.github.io/#devices) · [App issues](https://github.com/abaichuan1017/HeyBuds/issues)

The site is served directly from the root of `main` on GitHub Pages. It has no build step. To preview locally, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and open [localhost](http://127.0.0.1:8000/).

## Updating the catalog

The device list is a snapshot of the [HeyBuds 1.4.2 catalog](https://github.com/abaichuan1017/HeyBuds/blob/v1.4.2/docs/SUPPORTED_DEVICES.md). To refresh it, pass the matching stable release tag and its Markdown file to Node.js.

```sh
node scripts/catalog.mjs v1.4.2 path/to/docs/SUPPORTED_DEVICES.md
```

Review the generated `catalog.js` diff, aliases and model notes before publishing. Experimental speaker controls are tracked separately in `site.js`. Check each DMG link and both languages whenever a release changes its assets.

## Assets

The gallery uses the published screenshots from [HeyBuds v1.4.2](https://github.com/abaichuan1017/HeyBuds/tree/v1.4.2/docs/images) and [HeySpeaker 0.1 Beta 1](https://github.com/abaichuan1017/HeyBuds/tree/heyspeaker-v0.1-beta.1/Speaker/images). The HeyBuds panels are in Chinese in both locales. The speaker and helper previews follow the selected language. The product icons are from [HeyBuds v1.4.1](https://github.com/abaichuan1017/HeyBuds/tree/v1.4.1/docs) and the HeySpeaker beta. The frosted background and social preview use an AI-generated product illustration. The header and footer use the [HeySound wordmark](assets/wordmark.svg). The [favicon](assets/mark.svg) uses its paired notes. The background is positioned in `style.css` behind the active app preview. The Helper illustration is site artwork.
