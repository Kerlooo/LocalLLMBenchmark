<script>
  import { reveal } from './reveal.js';

  export let onBook;

  const hours = [
    { days: 'Lunedì – Giovedì', time: '7:00 – 23:00' },
    { days: 'Venerdì – Sabato', time: '7:00 – 2:00' },
    { days: 'Domenica', time: '9:00 – 22:00' },
  ];
</script>

<section id="orari" class="section visit">
  <div class="container">
    <header class="section__head" use:reveal>
      <p class="eyebrow">Orari &amp; luogo</p>
      <h2>Vieni a trovarci</h2>
      <p class="section__intro">
        Sei in centro, a quattro passi da Cadorna. Basta varcare la porta
        dorata.
      </p>
    </header>

    <div class="visit__grid">
      <div class="visit__card" use:reveal>
        <h3 class="visit__title">Orari di apertura</h3>
        <dl class="hours">
          {#each hours as row (row.days)}
            <div class="hours__row">
              <dt>{row.days}</dt>
              <dd>{row.time}</dd>
            </div>
          {/each}
        </dl>
        <p class="visit__note">
          Colazione dal martedì alla domenica, 7:00 – 12:00.<br />
          Happy hour dal lunedì al venerdì, 18:00 – 20:00.
        </p>
        <button type="button" class="btn btn--gold" on:click={onBook}>
          Prenota un tavolo
        </button>
      </div>

      <div class="visit__card" use:reveal={{ delay: 150 }}>
        <h3 class="visit__title">Dove siamo</h3>
        <address class="visit__address">
          Via dei Mercanti 8, 20121 Milano<br />
          <a href="tel:+390289451234">+39 02 8945 1234</a>
        </address>
        <p class="visit__note">
          Metro M2 · M3 — fermata Cadorna, 4 minuti a piedi.
        </p>

        <div
          class="visit__map"
          role="img"
          aria-label="Mappa stilizzata della zona di via dei Mercanti, a Milano, con la posizione del bar segnalata da un segnaposto dorato"
        >
          <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <rect width="400" height="280" fill="var(--color-bg-alt)" />
            <g stroke="var(--color-line)" stroke-width="7" stroke-linecap="round">
              <line x1="-10" y1="70" x2="410" y2="50" />
              <line x1="-10" y1="165" x2="410" y2="185" />
              <line x1="70" y1="-10" x2="90" y2="290" />
              <line x1="200" y1="-10" x2="185" y2="290" />
              <line x1="320" y1="-10" x2="335" y2="290" />
            </g>
            <line
              x1="-10"
              y1="255"
              x2="410"
              y2="120"
              stroke="var(--color-gold-soft)"
              stroke-width="10"
            />
            <rect
              x="252"
              y="196"
              width="88"
              height="58"
              rx="8"
              fill="var(--color-gold-soft)"
              opacity="0.45"
            />
            <g transform="translate(192 116)">
              <path
                d="M0 26 C -13 10 -18 3 -18 -6 A 18 18 0 1 1 18 -6 C 18 3 13 10 0 26 Z"
                fill="var(--color-gold)"
              />
              <circle cx="0" cy="-6" r="6" fill="var(--color-surface)" />
            </g>
            <text
              x="192"
              y="172"
              text-anchor="middle"
              font-family="Jost, sans-serif"
              font-size="13"
              letter-spacing="2"
              fill="var(--color-ink)"
              opacity="0.75"
            >
              VIA DEI MERCANTI 8
            </text>
          </svg>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .visit {
    background-color: var(--color-bg);
  }

  .visit__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(2rem, 5vw, 4rem);
    max-width: 62rem;
    margin-inline: auto;
  }

  .visit__card {
    padding: clamp(1.5rem, 4vw, 2.5rem);
    background-color: var(--color-surface);
    border: 1px solid var(--color-line);
    border-radius: 4px;
  }

  .visit__title {
    margin-bottom: 1.5rem;
    font-size: 1.6rem;
  }

  .hours__row {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--color-line);
  }

  .hours__row dt {
    color: var(--color-ink-soft);
  }

  .hours__row dd {
    font-weight: 500;
    color: var(--color-gold-deep);
    font-variant-numeric: tabular-nums;
  }

  .visit__note {
    margin: 1.25rem 0 1.75rem;
    font-size: 0.9rem;
    color: var(--color-ink-soft);
  }

  .visit__address {
    font-style: normal;
    line-height: 1.9;
  }

  .visit__address a {
    color: var(--color-gold-deep);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color 0.3s ease;
  }

  .visit__address a:hover,
  .visit__address a:focus-visible {
    border-bottom-color: var(--color-gold);
  }

  .visit__map {
    margin-top: 1.5rem;
    overflow: hidden;
    border: 1px solid var(--color-line);
    border-radius: 4px;
  }

  .visit__map svg {
    width: 100%;
    height: auto;
  }

  @media (max-width: 48rem) {
    .visit__grid {
      grid-template-columns: 1fr;
    }
  }
</style>