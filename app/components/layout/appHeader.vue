<script lang="ts" setup>
const setNowTime = ref(Date.now());
let timeInterval: NodeJS.Timeout | null = null;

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
});

onUnmounted(() => {
  if (timeInterval) clearInterval(timeInterval);
  menuTimeline?.kill();
});
</script>
<template>
  <header class="header">
    <div class="place-c-c">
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

    <!-- <nav>
      <ul class="header__nav">
        <li>
          <NuxtLink :to="{ name: RouteName.PROJECTS }" class="header__nav-item"
            >Projects<sup><LazyProjectCount /></sup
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
    </nav> -->
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  height: 31px;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10px;
  z-index: 20;

  &__nav {
    display: flex;
    gap: clamp(1.6rem, 2.4vw, 3.6rem);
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
}

.header {
  a {
    color: theme-color('secondary');
  }
  &__nav-item {
    font-variation-settings: 'wght' 600;
    transition: font-variation-settings $transition--fast;
    sup {
      color: theme-color('accent');
      font-size: 0.7em;
    }
    &:hover {
      font-variation-settings: 'wght' 900;
    }
  }
}
</style>
