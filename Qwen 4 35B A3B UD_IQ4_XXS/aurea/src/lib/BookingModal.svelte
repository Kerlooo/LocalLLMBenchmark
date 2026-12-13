<script>
  export let open = false;
  export let onClose = () => {};

  const fieldIds = ['name', 'date', 'time', 'people'];

  let dialogEl;
  let values = { name: '', date: '', time: '', people: '2' };
  let errors = {};
  let confirmed = null;

  function localToday() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  const today = localToday();

  /* Apre e chiude il dialog nativo in base alla prop `open` */
  $: if (dialogEl && open && !dialogEl.open) {
    resetForm();
    dialogEl.showModal();
  }

  $: if (dialogEl && !open && dialogEl.open) {
    dialogEl.close();
  }

  function resetForm() {
    values = { name: '', date: '', time: '', people: '2' };
    errors = {};
    confirmed = null;
  }

  function validate() {
    const next = {};

    const name = values.name.trim();
    if (!name) next.name = 'Inserisci il tuo nome.';
    else if (name.length < 2) next.name = 'Il nome deve avere almeno due caratteri.';

    if (!values.date) next.date = 'Scegli una data.';
    else if (values.date < today) next.date = 'La data non può essere nel passato.';

    if (!values.time) next.time = 'Scegli un orario.';

    const people = Number(values.people);
    if (!values.people) next.people = 'Indica il numero di persone.';
    else if (!Number.isInteger(people) || people < 1 || people > 12) {
      next.people = 'Inserisci un numero da 1 a 12.';
    }

    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    errors = validate();

    if (Object.keys(errors).length > 0) {
      // Porta il focus sul primo campo non valido
      const firstInvalid = fieldIds.find((field) => errors[field]);
      document.getElementById(`booking-${firstInvalid}`)?.focus();
      return;
    }

    confirmed = {
      name: values.name.trim(),
      date: formatDate(values.date),
      time: values.time,
      people: Number(values.people),
    };
  }

  function formatDate(value) {
    return new Date(`${value}T12:00:00`).toLocaleDateString('it-IT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  }

  /* Cliccando sull'overlay (fuori dal contenuto) il dialog si chiude */
  function handleBackdropClick(event) {
    if (event.target === dialogEl) onClose();
  }
</script>

<dialog
  bind:this={dialogEl}
  class="booking"
  aria-labelledby="booking-title"
  on:close={onClose}
  on:click={handleBackdropClick}
>
  <div class="booking__inner">
    {#if confirmed}
      <div class="booking__success" role="status">
        <svg class="booking__check" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="27" fill="none" stroke="currentColor" stroke-width="1.5" />
          <path
            d="M17 29l8 8 15-16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <h3 id="booking-title" class="booking__title">Prenotazione ricevuta</h3>
        <p class="booking__message">
          Grazie {confirmed.name}, ti aspettiamo {confirmed.date} alle
          {confirmed.time} per {confirmed.people}
          {confirmed.people === 1 ? 'persona' : 'persone'}.
        </p>
        <p class="booking__note">
          Questa è una dimostrazione: la prenotazione non viene salvata. Per una
          conferma reale chiamaci al +39 02 8945 1234.
        </p>
        <button type="button" class="btn btn--gold" on:click={onClose}>
          Chiudi
        </button>
      </div>
    {:else}
      <div class="booking__head">
        <h3 id="booking-title" class="booking__title">Prenota un tavolo</h3>
        <button
          type="button"
          class="booking__close"
          on:click={onClose}
          aria-label="Chiudi la finestra di prenotazione"
        >
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <path
              d="M4 4l12 12M16 4L4 16"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      <p class="booking__subtitle">
        Compila il modulo: ti aspettiamo nel nostro salotto.
      </p>

      <form class="booking__form" novalidate on:submit={handleSubmit}>
        <div class="booking__field">
          <label for="booking-name">Nome e cognome</label>
          <input
            id="booking-name"
            type="text"
            autocomplete="name"
            bind:value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'booking-name-error' : undefined}
          />
          {#if errors.name}
            <p class="booking__error" id="booking-name-error">{errors.name}</p>
          {/if}
        </div>

        <div class="booking__row">
          <div class="booking__field">
            <label for="booking-date">Data</label>
            <input
              id="booking-date"
              type="date"
              min={today}
              bind:value={values.date}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'booking-date-error' : undefined}
            />
            {#if errors.date}
              <p class="booking__error" id="booking-date-error">{errors.date}</p>
            {/if}
          </div>

          <div class="booking__field">
            <label for="booking-time">Orario</label>
            <input
              id="booking-time"
              type="time"
              bind:value={values.time}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? 'booking-time-error' : undefined}
            />
            {#if errors.time}
              <p class="booking__error" id="booking-time-error">{errors.time}</p>
            {/if}
          </div>
        </div>

        <div class="booking__field">
          <label for="booking-people">Numero di persone</label>
          <input
            id="booking-people"
            type="number"
            min="1"
            max="12"
            step="1"
            bind:value={values.people}
            aria-invalid={Boolean(errors.people)}
            aria-describedby={errors.people ? 'booking-people-error' : undefined}
          />
          {#if errors.people}
            <p class="booking__error" id="booking-people-error">{errors.people}</p>
          {/if}
        </div>

        <button type="submit" class="btn btn--gold booking__submit">
          Invia richiesta
        </button>
        <p class="booking__hint">
          Per gruppi più grandi o richieste speciali, chiama il +39 02 8945 1234.
        </p>
      </form>
    {/if}
  </div>
</dialog>

<style>
  .booking {
    width: 100%;
    max-width: min(30rem, calc(100vw - 2rem));
    /* Il reset globale `* { margin: 0 }` annulla il `margin: auto` del
       browser che centrerà il dialog: lo ripristiniamo qui. */
    margin: auto;
    max-height: calc(100dvh - 2rem);
    overflow-y: auto;
    padding: 0;
    border: none;
    border-top: 3px solid var(--color-gold);
    border-radius: 4px;
    background: var(--color-surface);
    color: var(--color-ink);
    box-shadow: 0 30px 80px rgba(43, 38, 32, 0.28);
  }

  .booking::backdrop {
    background: rgba(43, 38, 32, 0.45);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }

  .booking[open] {
    animation: booking-in 0.35s ease;
  }

  @keyframes booking-in {
    from {
      opacity: 0;
      transform: translateY(1rem) scale(0.98);
    }
  }

  .booking__inner {
    padding: clamp(1.75rem, 5vw, 2.5rem);
  }

  .booking__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .booking__title {
    font-size: 1.9rem;
  }

  .booking__close {
    padding: 0.4rem;
    background: none;
    border: none;
    color: var(--color-ink-soft);
    transition: color 0.25s ease;
  }

  .booking__close:hover,
  .booking__close:focus-visible {
    color: var(--color-ink);
  }

  .booking__subtitle {
    margin-top: 0.5rem;
    font-size: 0.95rem;
    color: var(--color-ink-soft);
  }

  .booking__form {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    margin-top: 1.75rem;
  }

  .booking__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.1rem;
  }

  .booking__field label {
    display: block;
    margin-bottom: 0.4rem;
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--color-ink-soft);
  }

  .booking__field input {
    width: 100%;
    padding: 0.75rem 0.9rem;
    background: var(--color-bg);
    border: 1px solid var(--color-line);
    border-radius: 2px;
    color: var(--color-ink);
    transition:
      border-color 0.25s ease,
      box-shadow 0.25s ease;
  }

  .booking__field input:focus {
    outline: none;
    border-color: var(--color-gold);
    box-shadow: 0 0 0 3px rgba(198, 161, 91, 0.18);
  }

  .booking__field input[aria-invalid='true'] {
    border-color: var(--color-error);
  }

  .booking__error {
    margin-top: 0.35rem;
    font-size: 0.82rem;
    color: var(--color-error);
  }

  .booking__submit {
    width: 100%;
    margin-top: 0.5rem;
  }

  .booking__hint {
    font-size: 0.8rem;
    text-align: center;
    color: var(--color-ink-soft);
  }

  .booking__success {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.9rem;
    text-align: center;
  }

  .booking__check {
    width: 3.5rem;
    color: var(--color-gold-deep);
  }

  .booking__message {
    font-size: 1.05rem;
  }

  .booking__note {
    font-size: 0.85rem;
    color: var(--color-ink-soft);
  }

  @media (max-width: 30rem) {
    .booking__row {
      grid-template-columns: 1fr;
    }
  }
</style>