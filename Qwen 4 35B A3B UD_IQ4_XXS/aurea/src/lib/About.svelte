<script>
  import { reveal } from './reveal.js';
</script>

<section id="chi-siamo" class="section about">
  <div class="container about__grid">
    <div class="about__text" use:reveal>
      <p class="eyebrow">Chi siamo</p>
      <h2>Un salotto dorato<br />in pieno centro</h2>
      <p>
        Nel 1987, in un elegante palazzo liberty di via dei Mercanti, è nata
        Aurea: un luogo dove il caffè del mattino e il tramonto al bancone si
        incontrano con la stessa cura. Torrefazioni in piccolo lotto, distillati
        rari, erbette del lago e dolci sfornati poco prima del servizio.
      </p>
      <p>
        Qui il tempo rallenta: luci basse, marmo caldo, il tintinnio dei
        bicchieri e una conversazione che non vuole finire. Aurea non è un bar
        qualsiasi — è il salotto della città, aperto a chi cerca un gesto
        elegante nella quotidianità.
      </p>

      <dl class="about__facts">
        <div class="about__fact">
          <dt>1987</dt>
          <dd>anno di apertura</dd>
        </div>
        <div class="about__fact">
          <dt>120+</dt>
          <dd>etichette al bancone</dd>
        </div>
        <div class="about__fact">
          <dt>02:00</dt>
          <dd>ultima ordinazione nel weekend</dd>
        </div>
      </dl>
    </div>

    <div class="about__panel" use:reveal={{ delay: 150 }}>
      <span class="about__letter" aria-hidden="true">A</span>
      <p class="about__caption">Via dei Mercanti 8 · Milano</p>
    </div>
  </div>
</section>

<style>
  .about {
    background-color: var(--color-bg);
  }

  .about__grid {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: clamp(2.5rem, 6vw, 5rem);
    align-items: center;
  }

  .about__text h2 {
    margin: 1rem 0 1.5rem;
  }

  .about__text p {
    max-width: 34rem;
    margin-bottom: 1.1rem;
    color: var(--color-ink-soft);
  }

  .about__facts {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(1.5rem, 4vw, 3rem);
    margin-top: 2.25rem;
  }

  .about__fact dt {
    font-family: var(--font-serif);
    font-size: 1.9rem;
    font-weight: 600;
    color: var(--color-gold-deep);
    line-height: 1.1;
  }

  .about__fact dd {
    margin-top: 0.25rem;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-ink-soft);
  }

  .about__panel {
    position: relative;
    display: grid;
    place-items: center;
    aspect-ratio: 4 / 5;
    background: linear-gradient(
      155deg,
      var(--color-surface) 0%,
      var(--color-gold-soft) 130%
    );
    border: 1px solid var(--color-line);
    border-radius: 4px;
  }

  .about__panel::before {
    content: '';
    position: absolute;
    inset: 1.1rem;
    border: 1px solid rgba(198, 161, 91, 0.4);
    border-radius: 2px;
    pointer-events: none;
  }

  .about__letter {
    font-family: var(--font-serif);
    font-size: clamp(6rem, 12vw, 9rem);
    font-weight: 500;
    line-height: 1;
    color: var(--color-gold-deep);
  }

  .about__caption {
    position: absolute;
    bottom: 2rem;
    font-size: 0.72rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--color-ink-soft);
  }

  @media (max-width: 48rem) {
    .about__grid {
      grid-template-columns: 1fr;
    }

    .about__panel {
      aspect-ratio: 4 / 3;
    }
  }
</style>