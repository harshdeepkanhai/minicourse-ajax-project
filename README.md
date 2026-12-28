# Your Moving Companion

A small web page for exploring a place before you move there. Enter a street and city, and it looks up related Wikipedia articles, recent New York Times coverage and a Google Street View photo.

It started in 2017 as the course project for Udacity's AJAX mini-course. In 2026 it was reworked in plain JavaScript, with no libraries and no build step.

## Status

| Source | State |
|---|---|
| Wikipedia | Works, no key needed |
| New York Times | Off: needs an API key, which must not be stored in browser code |
| Google Street View | Off: needs an API key |

When a news or Wikipedia request fails, the page shows a message and the other source still loads.

## Run it locally

You need a modern browser and Python 3 (or any other static file server).

```sh
git clone https://github.com/harshdeepkanhai/minicourse-ajax-project.git
cd minicourse-ajax-project
python -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000>.

## Project structure

```
index.html       Page markup and Content Security Policy
css/style.css    Layout, light and dark themes
js/script.js     API requests and rendering
```

## Security

- API data is added to the page as text, never parsed as HTML.
- Links from API responses are used only if they are `https:`.
- A Content Security Policy limits scripts to this site and requests to the APIs above.
- API keys do not belong in this repository or in browser code.

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Roadmap

- Add a small server that holds the API keys, to bring back news and Street View.
- Cancel earlier requests when a new search starts.
- Show loading and "no results" states.
- Add automated tests.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Credits

Based on the starter project from Udacity's AJAX mini-course. Data comes from the Wikipedia, New York Times and Google Street View APIs. This project is not affiliated with any of them.

## License

[MIT + No Capture (MITNC-1.1)](LICENSE), source-available
