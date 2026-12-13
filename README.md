# Netflix-style Streaming Website Demo

A responsive, cinematic streaming-platform landing page built with HTML, CSS and vanilla JavaScript.

## Features
- Netflix-inspired dark interface and red branding
- Responsive navigation and hero banner
- Continue Watching, Trending Now and genre recommendation rows
- Search filters titles on the page
- More Info modal and interactive play/demo notifications
- Dockerfile for running with Nginx

> This is a front-end learning demo, not the official Netflix service. Playback is a placeholder; connect only video content you own or are licensed to stream.

## Run locally
Open `index.html` in a browser, or run a local server:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Run with Docker

```bash
docker build -t netflix-demo .
docker run -d --name netflix-demo -p 8080:80 netflix-demo
```

Open `http://localhost:8080`.

## Project structure

```text
netflix-realistic-website/
├── index.html
├── style.css
├── script.js
├── Dockerfile
└── README.md
```
