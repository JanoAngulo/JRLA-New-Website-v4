<template>
  <div
    :class="['relative w-full app-slide max-md:overflow-y-auto max-md:overflow-x-hidden md:overflow-hidden', { 'is-active': activeSlide === 'home' }]">
    <div class="w-full h-full grid grid-cols-1 grid-rows-[auto_1fr] min-h-full md:grid-cols-[45fr_55fr] md:grid-rows-1">
      <!-- Left: accent block -->
      <section data-accent-surface class="relative overflow-hidden max-md:overflow-visible text-dark dark:bg-dark-primary bg-light-primary">
        <!-- Hairline on the seam between the designer and developer halves. -->
        <div class="seam bg-current/20" aria-hidden="true" data-reveal="draw" data-reveal-at="0.1"></div>

        <div class="relative flex flex-col justify-between h-full p-6 md:p-10 lg:p-14 lg:px-17 max-md:py-12 max-md:gap-8 max-md:min-h-full">
          <div class="flex items-center gap-3 text-xs tracking-[0.3em] uppercase font-Mono" data-reveal="fade" data-reveal-at="0.06">
            <span class="status-dot w-2 h-2 rounded-full bg-current opacity-90"></span>
            <span>Available for work</span>
          </div>

          <div class="flex flex-col gap-3">
            <p class="text-xs sm:text-sm tracking-[0.4em] uppercase font-Mono opacity-90" data-reveal="fade" data-reveal-at="0.1">Portfolio of</p>
            <h1 class="text-[clamp(3.25rem,18vw,5.5rem)] md:text-[clamp(2.75rem,8.5vw,7rem)] tracking-[-0.035em] leading-[0.9] wrap-break-word font-Gilroy-extra-bold uppercase">
              <span class="reveal-line leading-[0.95]"><span class="hnl-inner" data-reveal="line" data-reveal-at="0.12">John</span></span>
              <span class="reveal-line leading-[0.95]"><span class="hnl-inner" data-reveal="line" data-reveal-at="0.18">Russel</span></span>
              <span class="reveal-line leading-[0.95]"><span class="hnl-inner [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1.5px_var(--color-dark)] opacity-85" data-reveal="line" data-reveal-at="0.24">Angulo</span></span>
            </h1>
            <div class="flex items-baseline gap-2 mt-4 text-base font-Gilroy sm:text-lg md:text-xl" data-reveal="fade" data-reveal-at="0.3">
              <span class="opacity-70" aria-hidden="true">→</span>
              <!-- Typing is aria-hidden or screen readers read it a letter at a time;
                   they get the static sr-only string instead. -->
              <span class="capitalize" aria-hidden="true">{{ typed }}</span><span v-if="!done" class="caret inline-block ml-[0.1em]" aria-hidden="true">|</span>
              <span class="sr-only">Front-end developer, UI/UX designer, video editor, and vector artist.</span>
            </div>
          </div>

          <div class="flex items-end justify-between text-[10px] sm:text-xs tracking-[0.25em] uppercase font-Mono opacity-90" data-reveal="fade" data-reveal-at="0.34">
            <span>Bulacan · PH</span>
            <span>Est. 2021</span>
          </div>
        </div>
      </section>

      <!-- Right: content / wordmark -->
      <section class="relative overflow-hidden max-md:overflow-visible dark:bg-dark bg-light dark:text-light text-dark">
        <div class="dot-grid bg-size-[24px_24px]" aria-hidden="true"></div>

        <div class="absolute top-0 right-0 flex items-center h-full pr-3 pointer-events-none select-none md:pr-6" aria-hidden="true">
          <span data-reveal="drift" data-reveal-at="0.34" class="font-Gilroy-extra-bold dark:text-light/5 text-dark/5 text-[clamp(8rem,28vw,22rem)] tracking-[-0.01em] leading-[0.8] [writing-mode:vertical-rl] rotate-180">JRLA</span>
        </div>

        <div class="relative flex flex-col justify-between h-full p-6 md:p-10 lg:p-14 lg:px-17 max-md:gap-10 max-md:min-h-full">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 text-xs tracking-[0.3em] uppercase font-Mono" data-reveal="fade" data-reveal-at="0.08" data-reveal-o="0.7">
            <span>01 / Home</span>
          </div>

          <div class="max-w-lg @container flex flex-col gap-[clamp(1.25rem,3.2vw,2rem)]">
            <h2 class="text-[clamp(1.6rem,3.9vw,2.25rem)] tracking-[-0.032em] font-Gilroy-extra-bold uppercase leading-[0.9]">
              <span class="reveal-line"><span class="as-inner" data-reveal="line" data-reveal-at="0.16">Half designer.</span></span>
              <span class="reveal-line"><span class="as-inner" data-reveal="line" data-reveal-at="0.22">Half developer.</span></span>
              <span class="reveal-line"><span class="as-inner text-light-primary dark:text-dark-primary" data-reveal="line" data-reveal-at="0.28">Fully shipping.</span></span>
            </h2>

            <dl class="grid grid-cols-1 @md:grid-cols-2 border-y border-current/15 font-Mono" data-reveal="fade" data-reveal-at="0.32">
              <div class="flex flex-col gap-[0.45rem] py-[0.8rem] @md:pr-6">
                <dt class="text-[0.65rem] tracking-[0.3em] uppercase opacity-65">Practice</dt>
                <dd class="text-[0.8125rem] leading-[1.35] tracking-[0.01em] opacity-95">Front-end · UI/UX</dd>
              </div>
              <div class="flex flex-col gap-[0.45rem] py-[0.8rem] border-t border-current/15 @md:border-t-0 @md:border-l @md:pl-6">
                <dt class="text-[0.65rem] tracking-[0.3em] uppercase opacity-65">Scope</dt>
                <dd class="text-[0.8125rem] leading-[1.35] tracking-[0.01em] opacity-95">Web · Mobile · Motion · Vector</dd>
              </div>
            </dl>

            <!-- Both success actions above the fold, for visitors who never scroll. -->
            <div class="flex flex-col @md:flex-row gap-3" data-reveal="fade" data-reveal-at="0.35">
              <a :href="resume" download="Angulo-John-Russel-CV.pdf" class="btn btn-primary group no-underline">
                <span>Download CV</span>
                <i class="fa-solid fa-arrow-down transition-transform duration-250 ease-in-out hover-fine:group-hover:translate-y-0.5" aria-hidden="true"></i>
              </a>
              <button type="button" @click="$emit('go', 4)" class="btn btn-ghost group">
                <span>Write to me</span>
                <i class="fa-solid fa-arrow-right transition-transform duration-250 ease-in-out hover-fine:group-hover:translate-x-[3px]" aria-hidden="true"></i>
              </button>
            </div>
          </div>

          <div class="flex items-end justify-between gap-6 md:max-lg:pr-16">
            <div class="flex flex-col gap-3">
              <!-- data-reveal-o keeps the tween from landing at full opacity over the 65% rest. -->
              <p class="text-xs tracking-[0.3em] uppercase opacity-65 font-Gilroy" data-reveal="fade" data-reveal-at="0.34" data-reveal-o="0.65">Find me</p>
              <!-- Pills reveal 30ms apart so the row arrives as one gesture. -->
              <div class="flex gap-3 no-swipe">
                <a target="_blank" rel="noopener" aria-label="LinkedIn" href="https://www.linkedin.com/in/jrla1219/" class="social-pill group border-current text-inherit hover:bg-current hover-fine:hover:-translate-y-0.5" data-reveal="fade" data-reveal-at="0.37" data-reveal-y="12">
                  <i class="fa-brands fa-linkedin-in group-hover:text-light dark:group-hover:text-dark" aria-hidden="true"></i>
                </a>
                <a target="_blank" rel="noopener" aria-label="Facebook" href="https://www.facebook.com/Jano1219" class="social-pill group border-current text-inherit hover:bg-current hover-fine:hover:-translate-y-0.5" data-reveal="fade" data-reveal-at="0.40" data-reveal-y="12">
                  <i class="fa-brands fa-facebook-f group-hover:text-light dark:group-hover:text-dark" aria-hidden="true"></i>
                </a>
                <a target="_blank" rel="noopener" aria-label="Behance" href="https://www.behance.net/JRLA" class="social-pill group border-current text-inherit hover:bg-current hover-fine:hover:-translate-y-0.5" data-reveal="fade" data-reveal-at="0.43" data-reveal-y="12">
                  <i class="fa-brands fa-behance group-hover:text-light dark:group-hover:text-dark" aria-hidden="true"></i>
                </a>
              </div>
            </div>
            <!-- One block, not per line: each line already carries its own resting opacity. -->
            <div class="flex flex-col items-end text-right whitespace-nowrap" data-reveal="fade" data-reveal-at="0.37">
              <p class="text-xs tracking-[0.3em] uppercase opacity-65 font-Gilroy">Navigate <span class="hidden stacked:inline">↓</span><span class="stacked:hidden">→</span></p>
              <p class="mt-1 text-xs opacity-65 font-Gilroy stacked:hidden">scroll or ← → keys</p>
              <p class="hidden mt-1 text-xs opacity-65 font-Gilroy stacked:block">swipe ↑ or ↓</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
  import { panelEntrance } from '../composables/panelEntrance'

  export default {
    name: 'Home',
    // First load waits 260ms into the overlay's 700ms fade, so the entrance plays over a mostly-clear screen.
    mixins: [panelEntrance('home', { gateReady: true, readyDelay: 260 })],
    props: {
      activeSlide: String,
      settledSlide: String,
      windowWidth: Number,
      desktopHeight: Number,
      mobileHeight: Number,
      // True once the boot overlay starts leaving, not when the pager is measured.
      ready: { type: Boolean, default: false }
    },
    emits: ['go'],
    data() {
      return {
        resume: '/downloads/Angulo-John-Russel-CV.pdf',
        // Typed once, then still: WCAG 2.2.2 lets motion run unattended only under 5s,
        // and the sr-only line beside it already names all four disciplines.
        title: 'front-end developer.',
        typed: '',
        charIdx: 0,
        done: false,
        timer: null
      }
    },
    watch: {
      // Only type while Home is on screen; leaving mid-word resumes on return.
      activeSlide(val) {
        if (val === 'home') this.start()
        else this.stop()
      }
    },
    mounted() {
      this.start()
    },
    beforeUnmount() {
      this.stop()
    },
    methods: {
      start() {
        if (this.done || this.timer) return
        // Reduced motion gets the full title outright.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          this.typed = this.title
          this.done = true
          return
        }
        this.tick()
      },
      stop() {
        clearTimeout(this.timer)
        this.timer = null
      },
      tick() {
        this.charIdx++
        this.typed = this.title.slice(0, this.charIdx)
        if (this.charIdx >= this.title.length) {
          this.done = true
          this.timer = null
          return
        }
        this.timer = setTimeout(this.tick, 80)
      }
    }
  }
</script>

<style lang="css" scoped>
  /* Neither half moves as a block: sliding a half drags the seam across the accent surface. */

  /* CSS picks the draw axis per breakpoint; GSAP only drives 0→1. Default 1 keeps it drawn without JS. */
  .seam {
    position: absolute;
    inset: auto 0 0;
    height: 1px;
    transform: scaleX(var(--reveal-draw, 1));
    transform-origin: left;
  }
  @media (min-width: 48rem) {
    .seam {
      inset: 0 0 0 auto;
      width: 1px;
      height: auto;
      transform: scaleY(var(--reveal-draw, 1));
      transform-origin: top;
    }
  }

  /* inline-block gives GSAP a box to translate inside the mask. */
  .hnl-inner,
  .as-inner {
    display: inline-block;
  }

  /* Two beats on entry, then still (WCAG 2.2.2: unattended motion stays under 5s).
     Gated on .is-active so it replays when the visitor returns to Home. */
  .is-active .status-dot {
    animation: pulse 2s ease-in-out 2;
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 0.9; }
    50% { transform: scale(1.4); opacity: 0.4; }
  }

  /* Same gate for the caret blink. */
  .is-active .caret {
    animation: caret-blink 1s steps(1) infinite;
  }
  @keyframes caret-blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }

  /* Must stay last: same specificity as the .is-active loops above, so source order wins. */
  @media (prefers-reduced-motion: reduce) {
    .is-active .status-dot,
    .is-active .caret { animation: none; }
  }
</style>
