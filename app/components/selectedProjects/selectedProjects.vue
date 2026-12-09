<script lang="ts" setup>
import type { GetFrontpageQuery } from '#shared/types/generated/graphql';

type Frontpage = NonNullable<GetFrontpageQuery['frontpage']>;

defineProps<{
  title: Frontpage['selectedProjectsTitle'];
  projects: Frontpage['projects'];
}>();
</script>
<template>
  <div class="selected-projects">
    <div class="grid-r">
      <div class="grid-c-12 grid-c-sm-3 grid-c-md-2">
        <h2 class="h1">{{ title }}</h2>
      </div>
    </div>
    <div class="grid-c-12">
      <div class="spacing-tb-m">
        <SelectedProjectsItem
          v-for="project in projects"
          :key="project.slug"
          :project="project"
        />
      </div>
      <UiLink text="See all projects" :to="{ name: RouteName.PROJECTS }"
        ><LazyProjectCount
      /></UiLink>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.selected-projects {
}
</style>
