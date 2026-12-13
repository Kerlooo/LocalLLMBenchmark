<script>
  import { menuCategories } from './menuData.js';
  import { reveal } from './reveal.js';

  let active = menuCategories[0].id;

  $: activeCategory = menuCategories.find((category) => category.id === active);

  function selectCategory(id) {
    active = id;
  }

  /* Navigazione da tastiera tra le schede (pattern ARIA tabs) */
  function handleKeydown(event) {
    const index = menuCategories.findIndex((category) => category.id === active);
    let next = index;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % menuCategories.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + menuCategories.length) % menuCategories.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = menuCategories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    active = menuCategories[next].id;
    document.getElementById(`tab-${menuCategories[next].id}`)?.focus();
  }
</script>

<section id="menu" class="section menu">
  <div class="container">
    <header class="section__head" use:reveal>
      <p class="eyebrow">Il menu</p>
      <h2>Dalla tazzina al bicchiere</h2>
      <p class="section__intro">
        Quattro anime, un unico bancone. Scegli la categoria e lasciati
        sorprendere.
      </p>
    </header>

    <div
      class="menu__tabs"
      role="tablist"
      tabindex="-1"
      aria-label="Categorie del menu"
      on:keydown={handleKeydown}
    >
      {#each menuCategories as category (category.id)}
        <button
          type="button"
          role="tab"
          id="tab-{category.id}"
          class="menu__tab"
          aria-selected={active === category.id}
          aria-controls="panel-menu"
          tabindex={active === category.id ? 0 : -1}
          on:click={() => selectCategory(category.id)}
        >
          {category.label}
        </button>
      {/each}
    </div>

    {#key activeCategory.id}
      <div
        id="panel-menu"
        role="tabpanel"
        aria-labelledby="tab-{activeCategory.id}"
        tabindex="0"
        class="menu__panel"
      >
        <p class="menu__description">{activeCategory.description}</p>

        <ul class="menu__list">
          {#each activeCategory.items as item, i (item.name)}
            <li class="menu__item" style="--i: {i}">
              <div class="menu__item-head">
                <h3>{item.name}</h3>
                <span class="menu__dots" aria-hidden="true"></span>
                <span class="menu__price">{item.price}</span>
              </div>
              <p class="menu__item-desc">{item.description}</p>
            </li>
          {/each}
        </ul>
      </div>
    {/key}
  </div>
</section>

<style>
  .menu {
    background-color: var(--color-bg-alt);
  }

  .menu__tabs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.6rem;
  }

  .menu__tab {
    padding: 0.6rem 1.5rem;
    background: transparent;
    border: 1px solid var(--color-line);
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-ink-soft);
    transition:
      background-color 0.3s ease,
      border-color 0.3s ease,
      color 0.3s ease;
  }

  .menu__tab:hover {
    border-color: var(--color-gold);
    color: var(--color-gold-deep);
  }

  .menu__tab[aria-selected='true'] {
    background-color: var(--color-ink);
    border-color: var(--color-ink);
    color: var(--color-bg);
  }

  .menu__panel {
    margin-top: clamp(2.5rem, 5vw, 3.5rem);
  }

  .menu__description {
    max-width: 38rem;
    margin: 0 auto 2.5rem;
    text-align: center;
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.25rem;
    color: var(--color-ink-soft);
  }

  .menu__list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem 3rem;
    max-width: 62rem;
    margin-inline: auto;
  }

  .menu__item {
    padding: 1rem 1.1rem;
    border-radius: 4px;
    transition:
      background-color 0.3s ease,
      box-shadow 0.3s ease;
    animation: menu-in 0.5s ease both;
    animation-delay: calc(var(--i) * 60ms);
  }

  .menu__item:hover {
    background-color: var(--color-surface);
    box-shadow: 0 10px 30px rgba(43, 38, 32, 0.06);
  }

  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(0.75rem);
    }
  }

  .menu__item-head {
    display: flex;
    align-items: baseline;
    gap: 0.8rem;
  }

  .menu__item h3 {
    font-size: 1.35rem;
    font-weight: 600;
  }

  .menu__dots {
    flex: 1;
    border-bottom: 1px dotted var(--color-gold);
    opacity: 0.7;
    transform: translateY(-4px);
  }

  .menu__price {
    font-family: var(--font-serif);
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--color-gold-deep);
    white-space: nowrap;
  }

  .menu__item-desc {
    margin-top: 0.3rem;
    font-size: 0.92rem;
    color: var(--color-ink-soft);
  }

  @media (max-width: 48rem) {
    .menu__list {
      grid-template-columns: 1fr;
    }
  }
</style>