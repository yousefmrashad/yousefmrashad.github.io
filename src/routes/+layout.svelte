<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { profile, site } from '#lib/data';

  let { children } = $props();

  const year = new Date().getFullYear();
  let isDark = $state(false);
  let themeSwitchTimer: ReturnType<typeof setTimeout> | undefined;

  onMount(() => {
    isDark = document.documentElement.dataset.theme === 'dark';

    return () => {
      if (themeSwitchTimer) clearTimeout(themeSwitchTimer);
      document.documentElement.classList.remove('theme-switching');
    };
  });

  function toggleTheme() {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion) {
      root.classList.add('theme-switching');
      void root.offsetWidth; // flush styles so the transition is armed before colors change
    }

    isDark = !isDark;
    root.dataset.theme = isDark ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {}

    if (!reduceMotion) {
      clearTimeout(themeSwitchTimer);
      themeSwitchTimer = setTimeout(() => root.classList.remove('theme-switching'), 400);
    }
  }

  function scrollToTop() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
</script>

<svelte:head>
  <meta name="description" content={site.metaDescription} />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<button
  class="theme-toggle"
  type="button"
  onclick={toggleTheme}
  aria-pressed={isDark}
  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
  title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
>
  {#if isDark}
    <svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  {:else}
    <svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" stroke="none" />
      <path d="M17.5 3l.55 1.65L19.7 5.2l-1.65.55L17.5 7.4l-.55-1.65L15.3 5.2l1.65-.55z" fill="currentColor" stroke="none" />
    </svg>
  {/if}
</button>

<main id="main">
  {@render children()}
</main>

<footer class="site-footer">
  <div class="shell footer-inner">
    <span>© {year} {profile.name} · Set in Fraunces, Newsreader, and IBM Plex Mono · Built with SvelteKit</span>
    <button class="footer-top" type="button" onclick={scrollToTop}>Back to top ↑</button>
  </div>
</footer>
