<p align="center">
  <img src="docs/logo.png" width="100" alt="Shelf logo">
</p>

<h1 align="center">Shelf</h1>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="license: MIT">
  <img src="https://img.shields.io/badge/works%20with-nginx%20%7C%20Apache%20%7C%20Caddy-009639" alt="works with nginx, Apache and Caddy">
  <img src="https://img.shields.io/badge/JavaScript-optional-e0a526" alt="JavaScript optional">
</p>

<p align="center"><b>A clean, modern look for nginx, Apache and Caddy directory listings.</b></p>

![Shelf](docs/screenshot-light.png)

## What is Shelf?

Shelf gives the built-in directory listing of **nginx**, **Apache** and **Caddy** a clean, modern look. Your web server already lists your folders and files. Shelf only changes how that page looks. There's nothing to install or compile and no PHP or database: copy one folder and add a few lines to your config.

The listing works and looks right **with JavaScript turned off**. If JavaScript is on, Shelf adds a few extras on top.

## Features

- A modern, readable layout that looks the same on all three servers.
- Yellow folder icons, and file icons by type (video, image, audio, text, data, archive).
- Light and dark mode that follow the visitor's system setting.
- Works on phones and small screens.
- No outside requests: no web fonts, CDNs, analytics or trackers.
- No libraries: plain CSS and a few lines of plain JavaScript.

With JavaScript on, you also get:

- Search that filters the folder as you type.
- On nginx and Apache: full file names (nginx cuts long names at 50 characters) and a clickable folder path at the top (Home / Videos / ...). Caddy shows both even without JavaScript.

## Supported file types

| Icon | Extensions |
|---|---|
| Video | `.mp4` `.mkv` `.webm` `.avi` `.mov` `.flv` `.wmv` `.m4v` `.ts` |
| Image | `.jpg` `.jpeg` `.png` `.gif` `.webp` `.bmp` `.svg` |
| Audio | `.mp3` `.m4a` `.ogg` `.opus` `.flac` `.wav` `.aac` |
| Text | `.txt` `.md` `.nfo` `.log` `.srt` `.vtt` `.description` `.html` |
| Data | `.json` `.csv` `.xml` `.yml` `.yaml` |
| Archive | `.zip` `.7z` `.rar` `.gz` `.tar` `.torrent` `.iso` |

Any other file gets a general file icon. To add an extension, add it to the matching group in `_listing/style.css`.

## Installation

For every server, start by copying the `_listing` folder to your server, for example to `/srv/shelf/_listing`. Then follow the steps for your server below. In the examples, replace `/srv/files` with the folder you want to share, and `/srv/shelf/_listing` with where you copied Shelf.

### nginx

Needs the `http_addition_module`, which most packaged versions include (Debian, Ubuntu, and the official nginx.org builds, including Windows). Check with `nginx -V`.

1. Add the two blocks from [`nginx/nginx.conf.example`](nginx/nginx.conf.example) to your site's `server { }` block.
2. Check the config and reload:
   ```
   sudo nginx -t && sudo systemctl reload nginx
   ```

### Apache

Needs `mod_autoindex` and `mod_alias`, which are enabled on most installs.

1. Add the lines from [`apache/shelf.conf.example`](apache/shelf.conf.example) to your site's `<VirtualHost>` block.
2. Check the config and reload:
   ```
   sudo apachectl configtest && sudo systemctl reload apache2
   ```

### Caddy

Works with Caddy 2.

1. Add the blocks from [`caddy/Caddyfile.example`](caddy/Caddyfile.example) to your site in the Caddyfile.
2. Reload Caddy:
   ```
   sudo systemctl reload caddy
   ```

## Customise

- **Site name:** edit `Archive` in `_listing/header.html` (nginx and Apache) and `_listing/caddy.html` (Caddy).
- **Footer:** at the bottom of the same files (`footer.html` for nginx and Apache).
- **Colours:** set at the top of `_listing/style.css`.
- **After changing Shelf's files:** raise the `?v=1.1` number where they're linked, so visitors' browsers load the new version instead of a cached one.

Want to try it on Windows first? See the [`windows`](windows) folder (uses nginx).

## Screenshots

| Dark mode | JavaScript off |
|---|---|
| ![Dark mode](docs/screenshot-dark.png) | ![JavaScript off](docs/screenshot-no-js.png) |

## Credits

Inspired by [BetterListing](https://gitlab.com/devCoster/BetterListing). This is a separate implementation written from scratch, with no code from it.

## License

MIT. See [LICENSE](LICENSE).
