<!-- Global nav — pinned chrome, always legible across all four modes -->
<script lang="ts">
  import { page } from '$app/stores';

  let path = $derived($page.url.pathname);

  let links = [
    { href: '/', label: 'Index' },
    { href: '/works', label: 'Works' },
    { href: '/design', label: 'Design' },
  ];
</script>

<nav class="nav" aria-label="Primary">
  <a class="nav__brand" href="/" aria-current={path === '/' ? 'page' : undefined}>
    <span class="nav__dot" aria-hidden="true"></span>
    <span class="nav__name font-mono ttu tracked">blue red + purple</span>
  </a>
  <ul class="nav__links">
    {#each links as link}
      <li>
        <a
          href={link.href}
          class="nav__link font-mono ttu tracked f7"
          aria-current={path === link.href ? 'page' : undefined}
        >
          {link.label}
        </a>
      </li>
    {/each}
  </ul>
</nav>

<style>
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--chrome-inset) var(--edge);
    mix-blend-mode: difference;
    color: #fff;
  }
  .nav__brand {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: inherit;
    opacity: 0.7;
    transition: opacity 0.2s var(--ease);
  }
  .nav__brand:hover,
  .nav__brand[aria-current='page'] {
    opacity: 1;
  }
  .nav__dot {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 100%;
    background-color: currentColor;
  }
  .nav__name {
    font-size: var(--type-label);
    letter-spacing: 0.12em;
  }
  .nav__links {
    display: flex;
    gap: 1.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .nav__link {
    text-decoration: none;
    color: inherit;
    opacity: 0.5;
    transition: opacity 0.2s var(--ease);
  }
  .nav__link:hover,
  .nav__link[aria-current='page'] {
    opacity: 1;
  }
  @media (max-width: 30rem) {
    .nav__name {
      display: none;
    }
  }
</style>
