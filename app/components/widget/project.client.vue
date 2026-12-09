<script lang="ts" setup>
const { slug } = defineProps<{
  slug: string;
}>();
const { data } = await useProject(slug);
</script>

<template>
  <Widget :title="data?.title">
    <NuxtLink
      v-if="data"
      class="widget__body"
      :to="{ name: RouteName.PROJECT, params: { slug: data.slug } }"
    >
      <UiTypeIcon v-if="data.projectCaseType" :type="data.projectCaseType" />
      <p v-if="data.subHeader">{{ data.subHeader }}</p>
    </NuxtLink>
  </Widget>
</template>

<style lang="scss" scoped>
.widget {
  &__body {
    p {
      font-size: 10px;
      opacity: 0.5;
      margin-bottom: 5px;
    }
    .type-icon {
      text-align: center;
    }
    ::v-deep(.nuxt-icon svg) {
      height: clamp(4rem, 3vw, 6rem);
      width: clamp(4rem, 3vw, 6rem);
    }
  }
}
</style>
