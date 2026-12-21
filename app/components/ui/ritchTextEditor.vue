<script setup lang="ts">
import type { RichText } from '~/types/shared/rte';

defineProps<{
  data: RichText;
}>();

const { $sanitize } = useNuxtApp();
</script>
<template>
  <ClientOnly>
    <div v-html="$sanitize(data.html)" />
    <template #fallback>
      <div>{{ data.text }}</div>
    </template>
  </ClientOnly>
</template>
