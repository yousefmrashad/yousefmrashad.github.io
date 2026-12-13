<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { profile } from '#lib/data';

  let { children } = $props();

  const year = new Date().getFullYear();
  let isDark = $state(false);

  onMount(() => {
    isDark = document.documentElement.dataset.theme === 'dark';
  });

  function toggleTheme() {
    isDark = !isDark;
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {}
  }
</script>

<a class="skip-link" href="#main">Skip to content</a>

<header class="topbar">
  <div class="shell topbar-inner">
    <a class="brand" href="#top">{profile.name}</a>
    <div class="topbar-actions">
      <nav class="nav-links" aria-label="Primary">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#background">Background</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <button
        class="theme-toggle"
        type="button"
        onclick={toggleTheme}
        aria-pressed={isDark}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? 'Light' : 'Dark'}
      </button>
    </div>
  </div>
</header>

<main id="main">
  {@render children()}
</main>

<footer class="site-footer">
  <div class="shell footer-inner">
    <span>© {year} {profile.name}</span>
    <span>Built with SvelteKit</span>
    <span>{profile.location}</span>
  </div>
</footer>
