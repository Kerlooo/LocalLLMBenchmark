<script>
  export let onBook;
</script>

<section id="hero" class="hero" aria-label="Benvenuto da Aurea">
  <div class="hero__decor" aria-hidden="true">
    <svg class="hero__ring hero__ring--one" viewBox="0 0 400 400" fill="none">
      <circle cx="200" cy="200" r="199" stroke="currentColor" stroke-opacity="0.35" />
      <circle cx="200" cy="200" r="160" stroke="currentColor" stroke-opacity="0.22" />
      <circle cx="200" cy="200" r="120" stroke="currentColor" stroke-opacity="0.14" />
    </svg>
    <svg class="hero__ring hero__ring--two" viewBox="0 0 200 200" fill="none">
      <circle cx="100" cy="100" r="99" stroke="currentColor" stroke-opacity="0.3" />
      <circle cx="100" cy="100" r="70" stroke="currentColor" stroke-opacity="0.18" />
    </svg>
  </div>

  <div class="hero__content">
    <p class="hero__eyebrow">Milano · dal 1987</p>
    <h1 class="hero__title">Aurea</h1>
    <p class="hero__slogan">Dove il tempo sa di oro.</p>
    <div class="hero__actions">
      <button type="button" class="btn btn--gold" on:click={onBook}>
        Prenota un tavolo
      </button>
      <a class="btn btn--ghost" href="#menu">Scopri il menu</a>
    </div>
  </div>

  <a
    class="hero__scroll"
    href="#chi-siamo"
    aria-label="Scorri per scoprire chi siamo"
  >
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path
        d="M4 9l8 7 8-7"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </a>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100svh;
    display: grid;
    place-items: center;
    overflow: hidden;
    padding: calc(var(--navbar-height) + 2rem) 1.5rem 4.5rem;
    text-align: center;
    background: radial-gradient(
      115% 85% at 50% 0%,
      var(--color-surface) 0%,
      var(--color-bg) 48%,
      var(--color-bg-alt) 100%
    );
  }

  .hero__decor {
    position: absolute;
    inset: 0;
    color: var(--color-gold);
    pointer-events: none;
  }

  .hero__ring--one {
    position: absolute;
    top: -13rem;
    right: -11rem;
    width: 36rem;
  }

  .hero__ring--two {
    position: absolute;
    bottom: -7rem;
    left: -8rem;
    width: 21rem;
  }

  .hero__content {
    position: relative;
    max-width: 46rem;
  }

  .hero__eyebrow {
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0.34em;
    text-transform: uppercase;
    color: var(--color-gold-deep);
  }

  .hero__title {
    margin-top: 1.25rem;
    font-size: clamp(4rem, 15vw, 9.5rem);
    font-weight: 500;
    line-height: 1;
    letter-spacing: 0.12em;
    /* compensa il letter-spacing per una centratura perfetta */
    text-indent: 0.12em;
    text-transform: uppercase;
  }

  .hero__slogan {
    margin-top: 1.5rem;
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(1.3rem, 3.2vw, 1.8rem);
    color: var(--color-ink-soft);
  }

  .hero__actions {
    margin-top: 2.75rem;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }

  /* Animazione di entrata al caricamento */
  .hero__content > * {
    animation: fade-up 0.9s ease both;
  }

  .hero__content > :nth-child(1) {
    animation-delay: 0.15s;
  }

  .hero__content > :nth-child(2) {
    animation-delay: 0.3s;
  }

  .hero__content > :nth-child(3) {
    animation-delay: 0.45s;
  }

  .hero__content > :nth-child(4) {
    animation-delay: 0.6s;
  }

  @keyframes fade-up {
    from {
      opacity: 0;
      transform: translateY(1.5rem);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .hero__scroll {
    position: absolute;
    bottom: 1.75rem;
    left: 50%;
    translate: -50% 0;
    padding: 0.5rem;
    color: var(--color-ink-soft);
    transition: color 0.3s ease;
    animation: float 2.6s ease-in-out infinite;
  }

  .hero__scroll:hover,
  .hero__scroll:focus-visible {
    color: var(--color-gold-deep);
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(6px);
    }
  }

  @media (max-width: 30rem) {
    .hero__actions {
      flex-direction: column;
      width: 100%;
    }

    .hero__actions .btn {
      width: 100%;
    }
  }
</style>