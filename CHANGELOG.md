# Changelog

Notable changes to this project. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Responsive layout for phones, and a dark theme that follows the system setting.
- Page title, required fields, visible focus styles and screen reader announcements.
- Content Security Policy.
- README, changelog and security policy.

### Changed

- Rewrote the page script in plain JavaScript using `fetch`.
- Redesigned the page. The background photo now fills the window without stretching.
- License changed from MIT to MITNC-1.1 (source-available). Copies already obtained under MIT keep those terms.

### Removed

- jQuery 1.11.1.
- The hard-coded New York Times API key, which is no longer valid. News is off until a server-side proxy exists.

### Fixed

- Wikipedia links that pointed to broken addresses.
- Greeting that showed a stray comma when the street was empty.

### Security

- API data and user input are no longer inserted into the page as raw HTML.
- Links from API responses must use `https:`.
- Replaced JSONP over HTTP with `fetch` over HTTPS for Wikipedia.

## Initial version - 2017-03-15

### Added

- Address search with a Street View background, New York Times articles and Wikipedia links.
- Error messages for failed New York Times and Wikipedia requests.
