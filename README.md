# LinguaLive Website

Official product & Windows download website for **[LinguaLive](https://github.com/ALLIET-Software-Labs/lingualive)** — an open-source, 100% local, offline live English subtitle app for Windows by **[ALLIET Software Labs](https://alliet.company/)**.

- **Main App Source Code:** [github.com/ALLIET-Software-Labs/lingualive](https://github.com/ALLIET-Software-Labs/lingualive)
- **Windows Installers (.exe Releases):** [github.com/ALLIET-Software-Labs/lingualive/releases](https://github.com/ALLIET-Software-Labs/lingualive/releases)
- **Company:** [alliet.company](https://alliet.company/) · [contact@alliet.company](mailto:contact@alliet.company)

## Stack & Structure

Zero build step, zero runtime dependencies — static HTML, CSS, and vanilla JS tuned for instant loading:

- `index.html` — Landing page, interactive live caption bar preview, Windows CPU/GPU `.exe` download cards, hardware selector, specs, and FAQ
- `styles.css` — Design system aligned with `alliet.company` and `HirePilot AI`
- `app.js` — Live caption simulation, SHA-256 copy & download toast feedback, scroll progress, and automatic sync with the latest GitHub Release assets
- `assets/` — App icons (`lingualive-icon.jpg`, `lingualive.ico`)

## Local Preview

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Connect with ALLIET Software Labs

- **Website:** [https://alliet.company/](https://alliet.company/)
- **GitHub:** [https://github.com/ALLIET-Software-Labs](https://github.com/ALLIET-Software-Labs)
- **Email:** [contact@alliet.company](mailto:contact@alliet.company)
- **X (Twitter):** [https://x.com/allietlabs](https://x.com/allietlabs)
- **LinkedIn:** [https://www.linkedin.com/company/alliet-software-labs](https://www.linkedin.com/company/alliet-software-labs)
- **Instagram:** [https://www.instagram.com/allietsoftwarelabs/](https://www.instagram.com/allietsoftwarelabs/)
- **Facebook:** [https://www.facebook.com/people/Alliet-Software-Labs/61595647765690/](https://www.facebook.com/people/Alliet-Software-Labs/61595647765690/)

## License

MIT License — part of the [LinguaLive](https://github.com/ALLIET-Software-Labs/lingualive) open-source project by **[ALLIET Software Labs](https://alliet.company/)**.
