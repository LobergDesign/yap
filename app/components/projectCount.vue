<script lang="ts" setup>
// The header is on every page, so a slow CMS must not hold up server rendering
const { data } = useLazyFetch('/api/project-count', { server: false });
</script>
<template>
  <span v-if="data != null"> ({{ data }}) </span>
</template>
