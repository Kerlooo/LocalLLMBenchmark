<script>
  import { onMount } from 'svelte';

  export let onBook;

  const links = [
    { href: '#chi-siamo', label: 'Chi siamo' },
    { href: '#menu', label: 'Menu' },
    { href: '#orari', label: 'Orari & luogo' },
  ];

  let menuOpen = false;
  let scrolled = false;

  function handleScroll() {
    scrolled = window.scrollY > 24;
  }

  onMount(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  });

  function toggleMenu() {
    menuOpen = !menuOpen;
  }

  function closeMenu() {
    menuOpen = false;
  }

  function bookAndClose() {
    closeMenu();
    onBook();
  }
</script>

<header class="navbar" class:scrolled>
  <div class="container navbar__inner">
    <a
      class="logo"
      href="#hero"
      on:click={closeMenu}
      aria-label="Aurea — torna all'inizio della pagina"
    >
      Aurea<span class="logo__dot" aria-hidden="true">.</span>
    </a>

    <button
      type="button"
      class="navbar__toggle"
      aria-expanded={menuOpen}
      aria-controls="menu-principale"
      on:click={toggleMenu}
    >
      <span class="sr-only">{menuOpen ? 'Chiudi il menu' : 'Apri il menu'}</span>
      <span class="navbar__toggle-line" aria-hidden="true"></span>
      <span class="navbar__toggle-line" aria-hidden="true"></span>
    </button>

    <nav
      id="menu-principale"
      class="navbar__nav"
      class:open={menuOpen}
      aria-label="Navigazione principale"
    >
      <ul class="navbar__list">
        {#each links as link (link.href)}
          <li>
            <a class="navbar__link" href={link.href} on:click={closeMenu}>
              {link.label}
            </a>
          </li>
        {/each}
        <li>
          <button
            type="button"
            class="btn btn--gold btn--small"
            on:click={bookAndClose}
          >
            Prenota un tavolo
          </button>
        </li>
      </ul>
    </nav>
  </div>
</header>

<style>
  .navbar {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 50;
    height: var(--navbar-height);
    background: rgba(250, 246, 239, 0.85);
    background: color-mix(in srgb, var(--color-bg) 85%, transparent);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid transparent;
    transition:
      border-color 0.3s ease,
      box-shadow 0.3s ease;
  }

  .navbar.scrolled {
    border-bottom-color: var(--color-line);
    box-shadow: 0 8px 30px rgba(43, 38, 32, 0.06);
  }

  .navbar__inner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
  }

  .logo {
    font-family: var(--font-serif);
    font-size: 1.7rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-decoration: none;
    line-height: 1;
  }

  .logo__dot {
    color: var(--color-gold);
  }

  .navbar__toggle {
    display: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 2.75rem;
    height: 2.75rem;
    background: none;
    border: 1px solid var(--color-line);
    border-radius: 2px;
  }

  .navbar__toggle-line {
    width: 1.25rem;
    height: 1.5px;
    background-color: var(--color-ink);
    transition: transform 0.3s ease;
  }

  .navbar__toggle[aria-expanded='true'] .navbar__toggle-line:first-of-type {
    transform: translateY(3.75px) rotate(45deg);
  }

  .navbar__toggle[aria-expanded='true'] .navbar__toggle-line:last-of-type {
    transform: translateY(-3.75px) rotate(-45deg);
  }

  .navbar__list {
    display: flex;
    align-items: center;
    gap: 2.25rem;
  }

  .navbar__link {
    position: relative;
    padding: 0.25rem 0;
    font-size: 0.95rem;
    letter-spacing: 0.04em;
    text-decoration: none;
  }

  .navbar__link::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 1px;
    background-color: var(--color-gold);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.35s ease;
  }

  .navbar__link:hover::after,
  .navbar__link:focus-visible::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  /* ---------- Mobile ---------- */
  @media (max-width: 48rem) {
    .navbar__toggle {
      display: inline-flex;
    }

    .navbar__nav {
      position: absolute;
      top: 100%;
      left: -1.25rem;
      right: -1.25rem;
      padding: 0.75rem 1.25rem 1.5rem;
      background-color: var(--color-bg);
      border-bottom: 1px solid var(--color-line);
      box-shadow: 0 20px 40px rgba(43, 38, 32, 0.08);
      opacity: 0;
      visibility: hidden;
      transform: translateY(-0.5rem);
      transition:
        opacity 0.3s ease,
        transform 0.3s ease,
        visibility 0.3s;
    }

    .navbar__nav.open {
      opacity: 1;
      visibility: visible;
      transform: none;
    }

    .navbar__list {
      flex-direction: column;
      align-items: stretch;
      gap: 0.25rem;
    }

    .navbar__list li:last-child {
      margin-top: 0.9rem;
    }

    .navbar__link {
      display: block;
      padding: 0.75rem 0.25rem;
      border-bottom: 1px solid var(--color-line);
    }

    .navbar__link::after {
      display: none;
    }
  }
</style>