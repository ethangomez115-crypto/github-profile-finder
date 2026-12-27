# GitHub Profile Finder

A responsive browser app for looking up GitHub users and exploring their public repositories using GitHub's public REST API.

## Features
- Search by GitHub username
- Profile avatar, bio, location and public stats
- Recent public repositories with language and star counts
- Loading, empty and API error states
- No API key or build step required

## Run
Open `index.html` in a modern browser, or serve the folder:
```bash
python -m http.server 8000
``
Then visit http://localhost:8000.

## API
Uses the public GitHub REST API. Unauthenticated requests are subject to GitHub's rate limits.

## License
MIT