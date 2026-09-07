<!-- Global layout — loads fonts, base tokens, and the four mode kernels -->
<script lang="ts">
  import '../app.css';
  import '../styles/fonts.css';
  import '../styles/base.css';
  import '../styles/modes/essential.css';
  import '../styles/modes/brutal.css';
  import '../styles/modes/clay.css';
  import '../styles/modes/generative.css';
  import Nav from '../lib/components/Nav.svelte';
  import Footer from '../lib/components/Footer.svelte';
</script>

<Nav />
<slot />
<Footer />
