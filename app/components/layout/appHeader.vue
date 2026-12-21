<script lang="ts" setup>
const setNowTime = ref(Date.now());
let timeInterval: NodeJS.Timeout | null = null;
const nav = useTemplateRef('nav');

onMounted(() => {
  timeInterval = setInterval(() => {
    setNowTime.value = Date.now();
  }, 1000);
});
const { isActive, toggle, ease, duration } = useMenuLayout();
let menuTimeline: gsap.core.Timeline | null = null;

const getMenuTimeline = () => {
  if (menuTimeline) return menuTimeline;

  menuTimeline = gsap
    .timeline({
      paused: true,
      defaults: { duration, ease },
    })
    .to('#menu-top', { morphSVG: '#menu-burger-top' })
    .to('#menu-middle', { morphSVG: '#menu-burger-middle', opacity: 1 }, '<')
    .to('#menu-bottom', { morphSVG: '#menu-burger-bottom' }, '<')
    .to('#menu-top', { morphSVG: '#menu-close-a' })
    .to('#menu-middle', { morphSVG: '#menu-close-middle', opacity: 0 }, '<')
    .to('#menu-bottom', { morphSVG: '#menu-close-b' }, '<');
  return menuTimeline;
};

watch(isActive, (active) => {
  const tl = getMenuTimeline();
  if (active) tl.play();
  else tl.reverse();

  gsap.to(nav.value, {
    height: active ? 'auto' : 0,
    autoAlpha: active ? 1 : 0,
    duration,
    ease,
    overwrite: true,
  });
});

onUnmounted(() => {
  if (timeInterval) clearInterval(timeInterval);
  menuTimeline?.kill();
});
</script>
<template>
  <header class="header">
    <div class="place-c-c header__wrap">
      <div>
        <NuxtLink :to="{ name: RouteName.FRONTPAGE }">
          <Logo />
        </NuxtLink>
        <NuxtTime
          :datetime="setNowTime"
          locale="da-DK"
          time-zone="Europe/Copenhagen"
          hour="2-digit"
          minute="2-digit"
          second="2-digit"
        />
        <button
          class="header__menu-btn"
          :aria-label="isActive ? 'Close menu' : 'Open menu'"
          :aria-expanded="isActive"
          @click="toggle"
        >
          <nuxt-icon name="menu" />
        </button>
      </div>
    </div>
    <nav class="header__nav" ref="nav">
      <ul>
        <li>
          <NuxtLink
            :to="{ name: RouteName.PROJECTS }"
            class="header__nav-item justify-between"
            >Projects<span class="header__nav-item-count"
              ><LazyProjectCount /></span
          ></NuxtLink>
        </li>
        <li>
          <NuxtLink :to="{ name: RouteName.ABOUT }" class="header__nav-item"
            >About</NuxtLink
          >
        </li>
        <li>
          <NuxtLink :to="{ name: RouteName.CONTACT }" class="header__nav-item"
            >Contact</NuxtLink
          >
        </li>
      </ul>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  padding: 0 10px;
  z-index: 20;
  min-height: 31px;
  &__wrap {
    margin-top: 6px;
  }
  &::before {
    content: '';
    position: absolute;
    opacity: 0.6;
    inset: 0;
    background-color: theme-color('primary');
    box-shadow: 0 0px 20px rgba(255, 255, 255, 0.15);
    z-index: -1;
    border-radius: 6px;
  }

  time {
    display: inline-block;
    width: 120px;
    font-size: 9px;
    opacity: 0.6;
    text-align: center;
  }
  &__menu-btn {
    display: inline-block;
    vertical-align: middle;
  }
  &__nav {
    height: 0;
    overflow: hidden;
    opacity: 0;
    visibility: hidden;
    ul {
      padding: 10px 0;
    }
    li {
      padding: 5px 0;
    }
  }
  &__nav-item {
    color: theme-color('secondary');
    font-variation-settings: 'wght' 600;
    transition: font-variation-settings $transition--fast;

    &:hover {
      font-variation-settings: 'wght' 900;
    }
  }
  &__nav-item-count {
    color: theme-color('accent');
    margin-right: 8px;
  }
}
</style>
