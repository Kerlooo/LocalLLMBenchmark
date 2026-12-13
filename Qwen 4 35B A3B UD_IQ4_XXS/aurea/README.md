# Aurea — Bar & Caffetteria

Landing page one-page per un bar fittizio elegante di città.
Vite + Svelte (JavaScript), CSS scritto a mano, font self-hosted via `@fontsource`.

## Avvio

```bash
npm install
npm run dev      # server di sviluppo
npm run build    # build di produzione in dist/
npm run preview  # anteprima della build
```

## Struttura

```
aurea/
├── index.html              # pagina HTML (lang="it", meta, favicon)
├── vite.config.js
├── package.json
└── src/
    ├── main.js             # bootstrap + import font (@fontsource)
    ├── app.css             # stile globale: variabili tema, reset, utility
    ├── App.svelte          # composizione della pagina + stato del modal
    └── lib/
        ├── Navbar.svelte       # navbar fissa, menu mobile, smooth scroll
        ├── Hero.svelte         # hero a schermo intero
        ├── About.svelte        # sezione "Chi siamo"
        ├── Menu.svelte         # menu a schede (caffetteria, cocktail, aperitivi, dolci)
        ├── Visit.svelte        # orari, indirizzo, mappa stilizzata SVG
        ├── Footer.svelte       # contatti e social fittizi
        ├── BookingModal.svelte # form prenotazione con validazione lato client
        ├── menuData.js         # dati del menu
        └── reveal.js           # azione per le animazioni allo scroll
```

## Tema

Tutte le variabili (palette avorio/oro, font, layout) sono definite in
`src/app.css` dentro `:root`: basta modificarle lì per riplasmare il sito.