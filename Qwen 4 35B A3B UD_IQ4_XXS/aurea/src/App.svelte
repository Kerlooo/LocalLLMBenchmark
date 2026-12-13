<script>
  import Navbar from './lib/Navbar.svelte';
  import Hero from './lib/Hero.svelte';
  import About from './lib/About.svelte';
  import Menu from './lib/Menu.svelte';
  import Visit from './lib/Visit.svelte';
  import Footer from './lib/Footer.svelte';
  import BookingModal from './lib/BookingModal.svelte';

  let bookingOpen = false;

  function openBooking() {
    bookingOpen = true;
  }

  function closeBooking() {
    bookingOpen = false;
  }
</script>

<a class="skip-link" href="#contenuto">Salta al contenuto</a>

<Navbar onBook={openBooking} />

<main id="contenuto">
  <Hero onBook={openBooking} />
  <About />
  <Menu />
  <Visit onBook={openBooking} />
</main>

<Footer />

<BookingModal open={bookingOpen} onClose={closeBooking} />