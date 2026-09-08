# Sanath — Personal Safety Web App

A multi-page personal-safety web application ("Sanath") combining self-defense resources, mental health support, and emergency tools into one platform.

## Features
- **Home / Login / Signup** — user entry points
- **Self-Defense** (`defense.html`) — self-defense products and guidance
- **Panic Button** (`panic.html` + `panic.js`) — quick emergency trigger
- **Live Location Sharing** (`location.html` + `location.js`) — share location in an emergency
- **Police Contact** (`police.html`) — quick access to police/authorities
- **Mental Health** (`mental.html`) — CBT-related resources and support content
- **News** (`news.html`) — safety-related news/updates
- **Products** (`products.html`) — self-defense product listings
- **Social / Share** (`social.html`, `share.html`) — community/sharing features

## Tech Stack
- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure
```
sanath/
└── SANATH/
    ├── index.html / index.css        # Home page
    ├── login.html / signup.html       # Auth pages
    ├── defense.html / products.html   # Self-defense content & products
    ├── panic.html / panic.js          # Panic/emergency trigger
    ├── location.html / location.js    # Location sharing
    ├── police.html                    # Police/authority contact
    ├── mental.html                    # Mental health resources
    ├── news.html                      # News feed
    ├── social.html / share.html       # Social & sharing
    └── (associated .css files + image/icon assets)
```

## Getting Started
No build step required — static site.
```bash
git clone https://github.com/maria-kangsi19/sanath.git
cd sanath/SANATH
open index.html
```

## Notes
This is a front-end prototype (HTML/CSS/JS) — panic/location features currently run client-side only and would need a backend (for real SMS/location alerts, authentication, etc.) to be production-ready.
