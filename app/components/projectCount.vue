<script lang="ts" setup>
const { data } = useLazyFetch('/api/project-count');
</script>
<template>
  <span> ({{ data ?? 0 }}) </span>
</template>
