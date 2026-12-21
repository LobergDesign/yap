<script lang="ts" setup>
const { data, error } = await useFetch('/api/frontpage');
if (error.value) {
  throw createError({
    status: error.value.status,
    statusText: error.value.statusText,
    fatal: true,
  });
}
// ];
</script>

<template>
  <main v-if="data">
    <Hero v-if="data.heroSection" :hero="data.heroSection" />
    <div class="grid-w spacing-tb">
      <section class="spacing-tb">
        <div class="grid-r">
          <div class="grid-c-8 grid-c-sm-6 grid-c-md-4">
            <h2 v-if="data.introTitle">
              {{ data.introTitle }}
            </h2>
          </div>
        </div>
        <UiButton text="More about me" />
        <SideBySide v-if="data.introContent" :data="data.introContent" />
        <!-- <ThinkingOrb />
        <Orb2 />
        <Orb3 />
        <Orb4 /> -->
        <!-- Connecting -->
        <!-- <UiLink text="More about me" :href="RouteName.FRONTPAGE" /> -->
        <!-- <ui-link-new text="More about me" :to="{ name: RouteName.ABOUT }" /> -->
      </section>
      <!-- <div class="grid-r spacing-tb">
        <div
          v-for="(card, index) in cards"
          :key="index"
          class="grid-c-12 grid-c-sm-4 grid-c-md-2"
        >
          <Card
            :type="card.type"
            :title="card.title"
            :description="card.description"
            :link-href="card.linkHref"
          />
        </div>
      </div> -->
      <section class="grid-r">
        <LazySpotlight
          v-if="data.spotlight"
          class="spacing-tb"
          :title="data.spotlight.title"
          :sub-header="data.spotlight.subHeader"
          :link-href="data.spotlight.slug"
        />
      </section>
      <section class="grid-r">
        <LazySelectedProjects
          v-if="data.projects.length"
          class="spacing-tb"
          :title="data.selectedProjectsTitle"
          :projects="data.projects"
        />
      </section>
    </div>
    <ClientOnly>
      <NuxtErrorBoundary>
        <LazyWidgetHandler
          v-if="data.project?.slug"
          :project-slug="data.project?.slug"
        />
        <!-- Widgets are optional, so a broken one disappears instead of showing an error -->
        <template #error />
      </NuxtErrorBoundary>
    </ClientOnly>
  </main>
</template>
