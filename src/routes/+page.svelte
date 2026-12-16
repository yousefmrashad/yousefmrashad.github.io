<script lang="ts">
  import { onMount } from 'svelte';
  import { background, certifications, experience, heroFacts, profile, projects, skillGroups } from '#lib/data';
  import { reveal } from '#lib/reveal';

  const stops = [
    { id: 'top', label: 'Intro' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'background', label: 'Background' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' }
  ];

  // Group the hero name by word (keeping the global letter index for the
  // stagger) so each word stays intact instead of breaking between letters.
  const heroNameWords = profile.name.split(' ').map((word, wordIndex, words) => {
    const start = words.slice(0, wordIndex).reduce((sum, previous) => sum + previous.length + 1, 0);

    return word.split('').map((ch, charIndex) => ({ ch, index: start + charIndex }));
  });

  let activeIndex = $state(0);
  let thumbPct = $state(0);
  let dragging = $state(false);
  let trackEl = $state<HTMLDivElement | null>(null);
  let railAwake = $state(false);
  let fadeTimer: ReturnType<typeof setTimeout> | undefined;
  let labelPulse = $state(false);
  let labelTimer: ReturnType<typeof setTimeout> | undefined;

  function wakeRail() {
    railAwake = true;
    if (fadeTimer) clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => {
      if (!dragging) railAwake = false;
    }, 2600);
  }

  function pulseLabel() {
    labelPulse = true;
    if (labelTimer) clearTimeout(labelTimer);
    labelTimer = setTimeout(() => {
      labelPulse = false;
    }, 2600);
  }

  function holdRail() {
    railAwake = true;
    if (fadeTimer) clearTimeout(fadeTimer);
  }

  function handleRailFocusOut(event: FocusEvent) {
    const rail = event.currentTarget as HTMLElement;
    if (rail.contains(event.relatedTarget as Node)) return;
    wakeRail();
  }

  const pctForIndex = (index: number) => (index / (stops.length - 1)) * 100;

  const nearestIndex = (pct: number) =>
    Math.max(0, Math.min(stops.length - 1, Math.round((pct / 100) * (stops.length - 1))));

  const currentLabel = $derived(
    stops[dragging ? nearestIndex(thumbPct) : activeIndex].label
  );

  function updateActiveFromScroll() {
    if (dragging) return;
    wakeRail();
    const y = window.scrollY + window.innerHeight * 0.45;
    let idx = 0;
    stops.forEach((stop, i) => {
      const el = document.getElementById(stop.id);
      if (el && el.getBoundingClientRect().top + window.scrollY <= y) idx = i;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      idx = stops.length - 1;
    }
    if (idx !== activeIndex) pulseLabel();
    activeIndex = idx;
    thumbPct = pctForIndex(idx);
  }

  function goTo(index: number) {
    const el = document.getElementById(stops[index].id);
    if (!el) return;
    pulseLabel();
    activeIndex = index;
    thumbPct = pctForIndex(index);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.scrollIntoView();
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function pctFromPointer(event: PointerEvent) {
    if (!trackEl) return thumbPct;
    const rect = trackEl.getBoundingClientRect();
    return Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
  }

  function handlePointerDown(event: PointerEvent) {
    if (event.button > 0) return;
    const track = event.currentTarget as HTMLDivElement;
    track.setPointerCapture(event.pointerId);
    dragging = true;
    holdRail();
    document.documentElement.classList.add('rail-dragging');
    thumbPct = pctFromPointer(event);
  }

  function handlePointerMove(event: PointerEvent) {
    if (!dragging) return;
    thumbPct = pctFromPointer(event);
  }

  function handlePointerUp(event: PointerEvent) {
    if (!dragging) return;
    const track = event.currentTarget as HTMLDivElement;
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    dragging = false;
    document.documentElement.classList.remove('rail-dragging');
    wakeRail();
    goTo(nearestIndex(thumbPct));
  }

  onMount(() => {
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll);
    updateActiveFromScroll();

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (labelTimer) clearTimeout(labelTimer);
      document.documentElement.classList.remove('rail-dragging');
    };
  });
</script>

<svelte:head>
  <title>Yousef Rashad | AI &amp; ML Engineer</title>
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Yousef Rashad | AI &amp; ML Engineer" />
  <meta
    property="og:description"
    content="Portfolio of Yousef Rashad, AI and ML engineer and MSc researcher based in Egypt."
  />
  <meta property="og:url" content="https://yousefmrashad.github.io/" />
  <meta property="og:image" content="https://yousefmrashad.github.io/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Yousef Rashad | AI &amp; ML Engineer" />
  <meta
    name="twitter:description"
    content="Portfolio of Yousef Rashad, AI and ML engineer and MSc researcher based in Egypt."
  />
  <meta name="twitter:image" content="https://yousefmrashad.github.io/og-image.png" />
</svelte:head>

<div id="top"></div>

<nav
  class="side-rail"
  class:dragging={dragging}
  class:awake={railAwake}
  class:label-pulse={labelPulse}
  aria-label="Page sections"
  onpointerenter={holdRail}
  onpointerleave={wakeRail}
  onfocusin={holdRail}
  onfocusout={handleRailFocusOut}
>
  <div
    class="side-track"
    role="toolbar"
    aria-orientation="vertical"
    aria-label="Section slider"
    tabindex="-1"
    bind:this={trackEl}
    onpointerdown={handlePointerDown}
    onpointermove={handlePointerMove}
    onpointerup={handlePointerUp}
    onpointercancel={handlePointerUp}
  >
    <div class="side-fill" style={`height:${thumbPct}%`}></div>
    {#each stops as stop, i}
      <button
        type="button"
        class="side-stop"
        class:active={activeIndex === i}
        style={`top:${pctForIndex(i)}%`}
        onclick={() => goTo(i)}
        aria-label={`Go to ${stop.label}`}
        aria-current={activeIndex === i ? 'true' : undefined}
      >
        <span class="side-dot" aria-hidden="true"></span>
      </button>
    {/each}
    <div class="side-thumb" style={`top:${thumbPct}%`} aria-hidden="true">
      <span class="side-thumb-label">
        {#key currentLabel}
          {#each currentLabel.split('') as ch, i}
            <span class="side-letter" style="--i:{i}">{ch}</span>
          {/each}
        {/key}
      </span>
    </div>
  </div>
</nav>

<section class="hero">
  <div class="shell hero-grid">
    <div class="reveal" use:reveal>
      <p class="eyebrow">AI &amp; ML Engineer · MSc Researcher</p>
      <h1 aria-label={profile.name}>
        {#each heroNameWords as letters, wordIndex}
          <span class="hero-word" aria-hidden="true">
            {#each letters as letter}
              <span class="animated-letter" style="--i:{letter.index}">{letter.ch}</span>
            {/each}
          </span>
          {#if wordIndex < heroNameWords.length - 1}{' '}{/if}
        {/each}
      </h1>
      <p class="hero-exits">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <span aria-hidden="true">·</span>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <span aria-hidden="true">·</span>
        <a href={`mailto:${profile.email}`}>Email me ↗</a>
      </p>
    </div>

    <p class="hero-lede reveal" use:reveal>{profile.lede} <a class="hero-lede-ask" href="#contact">{profile.ledeAsk}</a></p>

    <aside class="facts reveal" use:reveal aria-label="Profile facts">
      <h2>At a glance</h2>
      <dl>
        {#each heroFacts as fact, i}
          <div style="--i:{i}">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        {/each}
      </dl>
    </aside>
  </div>
</section>

<section class="section" id="experience">
  <div class="shell">
    <div class="section-heading reveal" use:reveal>
      <h2 aria-label="Experience">
        {#each 'Experience'.split('') as ch, i}
          <span class="animated-letter" style="--i:{i}" aria-hidden="true">{ch}</span>
        {/each}
      </h2>
    </div>
    <div class="entries">
      <article class="entry reveal" use:reveal>
        <div>
          <h3>{experience.title}</h3>
          <p class="entry-role">{experience.role}</p>
          <p class="entry-meta">{experience.meta}</p>
        </div>
        <div class="entry-body">
          <p>{experience.detail}</p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section" id="projects">
  <div class="shell">
    <div class="section-heading reveal" use:reveal>
      <h2 aria-label="Projects">
        {#each 'Projects'.split('') as ch, i}
          <span class="animated-letter" style="--i:{i}" aria-hidden="true">{ch}</span>
        {/each}
      </h2>
    </div>

    <div class="projects-grid">
      {#each projects as project, i}
        <article class="project-card reveal" use:reveal style="--i:{i}">
          <p class="project-meta">{project.meta}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul class="project-points">
            {#each project.points as point}
              <li>{point}</li>
            {/each}
          </ul>
          <ul class="tag-list" aria-label={`${project.title} stack`}>
            {#each project.tags as tag}
              <li>{tag}</li>
            {/each}
          </ul>
          <a class="project-link" href={project.href} target="_blank" rel="noreferrer">
            {project.linkLabel} ↗
          </a>
        </article>
      {/each}
    </div>
    <p class="toying-link">
      <a href="/toying" aria-label="What I’m toying with, side experiments">
        <span class="psst">psst.</span>
        <span>what I’m toying with</span>
        <span class="psst-arrow" aria-hidden="true">↗</span>
      </a>
    </p>
  </div>
</section>

<section class="section" id="background">
  <div class="shell">
    <div class="section-heading reveal" use:reveal>
      <h2 aria-label="Background">
        {#each 'Background'.split('') as ch, i}
          <span class="animated-letter" style="--i:{i}" aria-hidden="true">{ch}</span>
        {/each}
      </h2>
    </div>

    <div class="entries">
      {#each background as entry, i}
        <article class="entry reveal" use:reveal style="--i:{i}">
          <div>
            <h3>{entry.title}</h3>
            <p class="entry-meta">{entry.institution}</p>
          </div>
          <div class="entry-body">
            <p>{entry.detail}</p>
            {#if entry.subline}
              <p class="entry-subline">{entry.subline}</p>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="section" id="skills">
  <div class="shell">
    <div class="section-heading reveal" use:reveal>
      <h2 aria-label="Skills">
        {#each 'Skills'.split('') as ch, i}
          <span class="animated-letter" style="--i:{i}" aria-hidden="true">{ch}</span>
        {/each}
      </h2>
    </div>

    <div class="skills-grid">
      {#each skillGroups as group}
        <article class="skill-group reveal" use:reveal>
          <h3 class="skill-title" aria-label={group.title}>
            {#each group.title.split('') as ch, i}
              <span class="animated-letter" style="--i:{i}" aria-hidden="true">{ch === ' ' ? '\u00A0' : ch}</span>
            {/each}
          </h3>
          <ul class="skill-chips">
            {#each group.skills as skill, i}
              <li class="skill-chip" style="--i:{i}">{skill}</li>
            {/each}
          </ul>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="section" id="certifications">
  <div class="shell">
    <div class="section-heading reveal" use:reveal>
      <h2 aria-label="Certifications">
        {#each 'Certifications'.split('') as ch, i}
          <span class="animated-letter" style="--i:{i}" aria-hidden="true">{ch}</span>
        {/each}
      </h2>
    </div>

    <div class="entries cert-entries">
      {#each certifications as certification, i}
        <article class="entry cert-entry reveal" use:reveal style="--i:{i}">
          <div>
            <h3>{certification.title}</h3>
            <p class="entry-meta">{certification.meta}</p>
          </div>
          <div class="entry-body">
            {#if certification.href}
              <a class="cert-link" href={certification.href} target="_blank" rel="noreferrer">
                Verification ↗
              </a>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="section" id="contact">
  <div class="shell">
    <div class="contact-panel reveal" use:reveal>
      <div>
        <p class="eyebrow">Contact</p>
        <h2>Let’s talk about the role.</h2>
        <p>
          I am looking for AI and ML engineering, applied AI, backend, and research-oriented work.
          If your team is hiring for any of those, a short message is the fastest way to reach me.
        </p>
      </div>
      <div>
        <div class="contact-links">
          <a href={`mailto:${profile.email}`} style="--i:0">{profile.email} ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" style="--i:1">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" style="--i:2">GitHub ↗</a>
        </div>
        <p class="contact-note">CV available on request.</p>
      </div>
    </div>
  </div>
</section>
