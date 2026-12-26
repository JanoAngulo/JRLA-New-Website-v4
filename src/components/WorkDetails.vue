<template>
  <div class="grid justify-center w-full pb-4 sm:pb-10 work-details sm:p-10">
    <div class="container space-y-1 overflow-hidden lg:space-y-8 md:space-y-4">
      <div class="relative grid gap-1 md:flex lg:gap-8 md:gap-4">
        <div :class="[work.color, work.textColor || 'text-light']" class="xl:w-[30vw] lg:w-[50vw] w-full h-full sm:p-10 p-4 relative">
          <img v-if="work.imgBackground" class="absolute top-0 left-0 object-cover w-full h-full opacity-50 pointer-events-none mix-blend-soft-light" :src="work.imgBackground" loading="lazy" alt="" aria-hidden="true" role="presentation" />
          <div class="relative space-y-8">
            <button type="button" @click="$emit('close')" class="group inline-flex items-center gap-[0.6rem] min-h-11 py-2 bg-transparent border-0 text-inherit font-Mono text-[0.7rem] tracking-[0.3em] uppercase cursor-pointer transition-[gap] duration-250 hover:gap-[0.85rem] before:content-[''] before:inline-block before:w-6 before:h-px before:bg-current before:opacity-50 before:transition-[width,opacity] before:duration-300 hover:before:w-9 hover:before:opacity-100 focus-visible:[outline:2px_solid_currentColor] focus-visible:outline-offset-4 focus-visible:rounded-sm" aria-label="Back to works">
              <i class="fa-solid fa-arrow-left transition-transform duration-300 ease-in-out hover-fine:group-hover:-translate-x-[3px]" aria-hidden="true"></i>
              <span>Back to Works</span>
            </button>
            <h2 class="font-Gilroy-extra-bold uppercase text-[clamp(1.75rem,4vw,3rem)] leading-[0.95] tracking-[-0.025em]">{{ work.title }}</h2>
            <div class="font-Mono text-sm">
              <div class="flex justify-between border-b border-current/15 py-1.5">
                <p class="uppercase tracking-[0.3em] text-[0.625rem]">Role</p>
                <p>{{ work.role }}</p>
              </div>
              <div class="flex justify-between border-b border-current/15 py-1.5">
                <p class="uppercase tracking-[0.3em] text-[0.625rem]">Tools</p>
                <p>{{ work.tools }}</p>
              </div>
              <div class="flex justify-between border-b border-current/15 py-1.5">
                <p class="uppercase tracking-[0.3em] text-[0.625rem]">Year</p>
                <p class="tabular-nums">{{ work.year }}</p>
              </div>
              <div class="flex justify-between border-b border-current/15 py-1.5">
                <p class="uppercase tracking-[0.3em] text-[0.625rem]">Type</p>
                <p>{{ work.type }}</p>
              </div>
              <div class="flex justify-between border-b border-current/15 py-1.5">
                <p class="uppercase tracking-[0.3em] text-[0.625rem] text-left">Project Type</p>
                <p class="text-right">{{ work.projectType }}</p>
              </div>
              <div class="flex justify-between py-1.5">
                <p class="uppercase tracking-[0.3em] text-[0.625rem]">Status</p>
                <p>{{ work.status }}</p>
              </div>
            </div>
            <a
              v-if="work.link"
              :href="work.link"
              target="_blank"
              rel="noopener"
              class="btn btn-primary group w-full no-underline">
              <span>{{ work.btnText }}</span>
              <i class="fa-solid fa-arrow-up-right-from-square transition-transform duration-250 ease-in-out hover-fine:group-hover:translate-x-0.5 hover-fine:group-hover:-translate-y-0.5" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <!-- Stacked on mobile the absolute img collapses to 0 height; the ratio supplies one below md. -->
        <div class="relative w-full aspect-4/3 md:aspect-auto md:h-auto overflow-hidden">
          <img class="absolute top-0 left-0 object-cover w-full h-full" loading="lazy" :src="work.imgSide" :alt="`${work.title} hero preview`" />
        </div>
      </div>

      <img
        v-for="(src, i) in boards"
        :key="src"
        class="w-full h-auto"
        loading="lazy"
        decoding="async"
        :src="src"
        :width="work.boardSizes?.[i]?.[0]"
        :height="work.boardSizes?.[i]?.[1]"
        :alt="`${work.title} project screen ${i + 1}`" />
    </div>
  </div>
</template>

<script>
  export default {
    name: 'WorkDetails',
    props: {
      work: Object
    },
    emits: ['close'],
    computed: {
      boards() {
        return [this.work.imgContent1, this.work.imgContent2, this.work.imgContent3].filter(Boolean)
      }
    },
    // async setup holds <Suspense> on the skeleton for the hero images only; the boards load lazily.
    async setup(props) {
      function loadImage(src) {
        return new Promise((resolve) => {
          const img = new window.Image()
          img.onload = () => resolve()
          // Resolve on error too, so a broken image can't hold the dialog shut.
          img.onerror = () => resolve()
          img.src = src
        })
      }

      await Promise.all([props.work.imgBackground, props.work.imgSide].filter(Boolean).map(loadImage))
      return {}
    }
  }
</script>
