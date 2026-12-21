export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) {
    return;
  }
  const { isActive } = useMenuLayout();

  if (isActive) isActive.value = false;
});
