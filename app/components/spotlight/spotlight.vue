<script lang="ts" setup>
import type { GetFrontpageQuery } from '#shared/types/generated/graphql';

type SpotlightData = NonNullable<
  NonNullable<GetFrontpageQuery['frontpage']>['spotlight']
>;

defineProps<{
  title: SpotlightData['title'];
  subHeader: SpotlightData['subHeader'];
  linkHref: SpotlightData['slug'];
  image?: SpotlightData['image'];
}>();
</script>
<template>
  <div class="spotlight">
    <NuxtLink
      v-if="image"
      :to="{ name: RouteName.PROJECT, params: { slug: linkHref } }"
    >
      <UiImage :image="image" class="spotlight__image-container" />
    </NuxtLink>
    <ui-placeholder class="spotlight__image-container" v-else />
    <div class="grid-r">
      <div class="grid-c-12 grid-c-sm-2">
        <h4>({{ title }})</h4>
      </div>
      <div class="grid-c-12 grid-c-sm-4">
        <p v-if="subHeader" class="h3">{{ subHeader }}</p>
      </div>
      <div class="grid-c-12 grid-c-sm-2 spotlight__link">
        <UiLink
          text="Go to project"
          :to="{ name: RouteName.PROJECT, params: { slug: linkHref } }"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.spotlight {
  .h3 {
    max-width: 280px;
    margin-top: 0;
  }
  &__image-container {
    margin-bottom: clamp(2px, 1vw, 10px);
  }
  &__link {
    text-align: left;
    @include viewport-medium {
      text-align: right;
    }
    a {
      display: inline-block;
    }
  }
}
</style>
