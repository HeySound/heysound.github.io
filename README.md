# [HeySound for Mac](https://heysound.github.io/)

[中文官网](https://heysound.github.io/?lang=zh) · [English](https://heysound.github.io/?lang=en) · [Device lookup](https://heysound.github.io/#devices)

| App | macOS | Source and support |
| --- | --- | --- |
| [HeyBuds 2.0](https://heysound.github.io/#heybuds) | 26+, Apple silicon | [HeyBuds](https://github.com/HeySound/HeyBuds) |
| [HeyBuds Classic 1.0](https://heysound.github.io/#heybudsclassic) | 13–15, Universal 2 for Intel and Apple silicon | [Classic](https://github.com/HeySound/HeyBuds/tree/classic-v1.0) |
| [HeySound Helper 1.0](https://heysound.github.io/#heysoundhelper) | 26+, Apple silicon | [Headphone and speaker setup](https://github.com/HeySound/HeyBuds/blob/main/docs/ADAPT_DEVICE.md#english) |
| [HeySpeaker 0.3](https://heysound.github.io/#heyspeaker) | 26+, Apple silicon | [HeySpeaker](https://github.com/HeySound/HeySpeaker) |

[Headphone and Helper issues](https://github.com/HeySound/HeyBuds/issues) · [Speaker issues](https://github.com/HeySound/HeySpeaker/issues)

The site is served directly from the root of `main` on GitHub Pages. It has no build step. To preview locally, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and open [localhost](http://127.0.0.1:8000/).

## Updating the catalog

The macOS selector switches between the [HeyBuds 2.0 catalog](https://github.com/HeySound/HeyBuds/blob/v2.0/docs/SUPPORTED_DEVICES.md) and the [Classic 1.0 catalog](https://github.com/HeySound/HeyBuds/blob/classic-v1.0/docs/SUPPORTED_DEVICES.md). Use the source tag and corresponding Markdown file for each edition.

```sh
node scripts/catalog.mjs v2.0 modern/docs/SUPPORTED_DEVICES.md classic-v1.0 classic/docs/SUPPORTED_DEVICES.md
```

Review the generated `catalog.js` diff, aliases and model notes before publishing. The same device may offer different controls in each edition. Check the three experimental speaker profiles in `site.js` against [HeySpeaker](https://github.com/HeySound/HeySpeaker/blob/main/README_EN.md). Update its downloads and issue links independently of HeyBuds. Check all four product links, downloads, previews and device results in both languages on desktop and mobile.

## Assets

The gallery uses the screenshots and icons from [HeyBuds](https://github.com/HeySound/HeyBuds/tree/v2.0/docs), [Classic](https://github.com/HeySound/HeyBuds/tree/classic-v1.0/docs) and [HeySpeaker](https://github.com/HeySound/HeySpeaker/tree/v0.3/images). The HeyBuds panels are in Chinese in both locales. The speaker and helper previews follow the selected language. The frosted background and social preview use an AI-generated product illustration. The header and footer use the [HeySound wordmark](assets/wordmark.svg). The [favicon](assets/mark.svg) uses its paired notes. The background is positioned in `style.css` behind the active app preview. The Helper illustration is site artwork.
