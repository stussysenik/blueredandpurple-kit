<!-- Global footer — minimal, persistent -->
<script lang="ts">
  let year = new Date().getFullYear();
</script>

<footer class="footer">
  <p class="font-mono f7 ttu tracked">
    © {year} blue red + purple — All rights reserved
  </p>
</footer>

<style>
  .footer {
    position: relative;
    z-index: 1;
    padding: 2rem var(--edge);
    border-top: 1px solid var(--line);
    text-align: center;
  }
  .footer p {
    margin: 0;
    color: var(--ink-3);
    letter-spacing: 0.1em;
  }
</style>
