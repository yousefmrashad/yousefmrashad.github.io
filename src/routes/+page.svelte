<script lang="ts">
  import { onMount } from 'svelte';
  import { background, experience, heroFacts, profile, projects, skillGroups } from '#lib/data';

  onMount(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    document.documentElement.classList.add('reveal-on');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  });
</script>

<svelte:head>
  <title>Yousef Rashad | AI &amp; ML Engineer</title>
</svelte:head>

<div id="top"></div>

<section class="hero">
  <div class="shell hero-grid">
    <div class="reveal">
      <p class="eyebrow">AI &amp; ML Engineer · MSc Researcher in Computer Engineering</p>
      <h1>{profile.name}</h1>
      <div class="hero-actions">
        <a class="button button-primary" href="#projects">See the projects</a>
        <a class="button button-secondary" href={`mailto:${profile.email}`}>Email me</a>
      </div>
    </div>

    <aside class="facts reveal" aria-label="Profile facts">
      <h2>At a glance</h2>
      <dl>
        {#each heroFacts as fact}
          <div>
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
    <div class="section-heading reveal">
      <span class="section-number">01</span>
      <h2>Experience</h2>
      <span class="section-rule" aria-hidden="true"></span>
    </div>
    <div class="background-grid">
      <article class="background-entry reveal">
        <div>
          <h3>{experience.title}</h3>
          <p class="entry-institution">{experience.meta}</p>
        </div>
        <p>{experience.detail}</p>
      </article>
    </div>
  </div>
</section>

<section class="section" id="projects">
  <div class="shell">
    <div class="section-heading reveal">
      <span class="section-number">02</span>
      <h2>Projects</h2>
      <span class="section-rule" aria-hidden="true"></span>
    </div>

    <div class="projects-grid">
      {#each projects as project}
        <article class="project-card reveal">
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
  </div>
</section>

<section class="section" id="background">
  <div class="shell">
    <div class="section-heading reveal">
      <span class="section-number">03</span>
      <h2>Background</h2>
      <span class="section-rule" aria-hidden="true"></span>
    </div>

    <div class="background-grid">
      {#each background as entry}
        <article class="background-entry reveal">
          <div>
            <h3>{entry.title}</h3>
            <p class="entry-institution">{entry.institution}</p>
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
    <div class="section-heading reveal">
      <span class="section-number">04</span>
      <h2>Skills</h2>
      <span class="section-rule" aria-hidden="true"></span>
    </div>

    <div class="skills-grid">
      {#each skillGroups as group}
        <article class="skill-group reveal">
          <h3>{group.title}</h3>
          <ul>
            {#each group.skills as skill}
              <li>{skill}</li>
            {/each}
          </ul>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="section" id="contact">
  <div class="shell">
    <div class="contact-panel reveal">
      <div>
        <p class="eyebrow">05 · Contact</p>
        <h2>Let’s talk about the role.</h2>
        <p>
          I am looking for AI and ML engineering, applied AI, backend, and research-oriented work.
          If your team is hiring for any of those, a short message is the fastest way to reach me.
        </p>
      </div>
      <div>
        <div class="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <p class="contact-note">CV available on request.</p>
      </div>
    </div>
  </div>
</section>
