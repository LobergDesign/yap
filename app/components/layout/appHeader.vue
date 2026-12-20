<script lang="ts" setup></script>
<template>
  <header class="header grid-w">
    <NuxtLink :to="{ name: RouteName.FRONTPAGE }" class="header__logo">
      <Logo />
    </NuxtLink>
    <nav>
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
    </nav>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(5px, 0.8vw, 10px) 0;

  &__nav {
    display: flex;
    gap: clamp(1.6rem, 2.4vw, 3.6rem);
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
