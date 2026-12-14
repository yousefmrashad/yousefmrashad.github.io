<script lang="ts">
  import { onMount } from 'svelte';
  import { toyingProjects } from '#lib/data';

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
  <title>What I’m toying with | Yousef Rashad</title>
</svelte:head>

<div class="shell toying">
  <p class="back-link-wrap">
    <a class="back-link" href="/">← Back to the main page</a>
  </p>

  <div class="reveal">
    <p class="eyebrow">Side experiments</p>
    <h1 aria-label="What I’m toying with">
      {#each 'What I’m toying with'.split('') as ch, i}
        <span class="toying-title-letter" style="--i:{i}" aria-hidden="true">{ch === ' ' ? '\u00A0' : ch}</span>
      {/each}
    </h1>
    <p class="toying-intro">
      Smaller builds and experiments beside the main projects, shipped but not the headline act. A couple were vibed into existence with AI coding assistants, and their labels say so.
    </p>
  </div>

  <div class="entries">
    {#each toyingProjects as project, i}
      <article class="entry reveal" style="--i:{i}">
        <div>
          <h3>{project.title}</h3>
          <p class="entry-institution">{project.meta}</p>
        </div>
        <div class="entry-body">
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
        </div>
      </article>
    {/each}
  </div>
</div>
