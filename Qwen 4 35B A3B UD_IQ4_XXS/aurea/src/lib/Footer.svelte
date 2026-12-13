<script>
  const year = new Date().getFullYear();
</script>

<footer class="footer">
  <div class="container footer__grid">
    <div class="footer__brand">
      <p class="footer__logo">Aurea<span aria-hidden="true">.</span></p>
      <p class="footer__tagline">Dove il tempo sa di oro.</p>
    </div>

    <div class="footer__block">
      <h2 class="footer__heading">Contatti</h2>
      <address class="footer__address">
        Via dei Mercanti 8, 20121 Milano<br />
        <a href="tel:+390289451234">+39 02 8945 1234</a><br />
        <a href="mailto:ciao@aureabar.it">ciao@aureabar.it</a>
      </address>
    </div>

    <div class="footer__block">
      <h2 class="footer__heading">Seguici</h2>
      <ul class="footer__social">
        <li>
          <a
            href="https://www.instagram.com/aurea.bar"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </li>
        <li>
          <a
            href="https://www.facebook.com/aureabar.milano"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
        </li>
        <li>
          <a
            href="https://open.spotify.com/user/aurea-playlist"
            target="_blank"
            rel="noopener noreferrer"
          >
            La nostra playlist
          </a>
        </li>
      </ul>
    </div>
  </div>

  <div class="container footer__bottom">
    <p>© {year} Aurea Bar &amp; Caffetteria — Milano</p>
    <p>Sito dimostrativo · social e contatti fittizi</p>
  </div>
</footer>

<style>
  .footer {
    padding-top: clamp(3.5rem, 8vw, 5rem);
    background-color: var(--color-ink);
    color: var(--color-bg);
  }

  .footer a {
    color: rgba(250, 246, 239, 0.78);
    text-decoration: none;
    transition: color 0.3s ease;
  }

  .footer a:hover,
  .footer a:focus-visible {
    color: var(--color-gold);
  }

  .footer__grid {
    display: grid;
    grid-template-columns: 1.2fr 1fr 1fr;
    gap: 2.5rem;
    padding-bottom: 3rem;
  }

  .footer__logo {
    font-family: var(--font-serif);
    font-size: 2.2rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    line-height: 1;
  }

  .footer__logo span {
    color: var(--color-gold);
  }

  .footer__tagline {
    margin-top: 0.6rem;
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.1rem;
    color: rgba(250, 246, 239, 0.65);
  }

  .footer__heading {
    margin-bottom: 1.1rem;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--color-gold);
  }

  .footer__address {
    font-style: normal;
    line-height: 1.9;
  }

  .footer__social {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .footer__bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem;
    padding-block: 1.5rem;
    border-top: 1px solid rgba(250, 246, 239, 0.14);
    font-size: 0.8rem;
    color: rgba(250, 246, 239, 0.55);
  }

  @media (max-width: 48rem) {
    .footer__grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
</style>