<template>
  <div class="layout-default" :dir="direction" :style="{ textAlign }">
    <a href="#main-content" class="skip-link">{{ $t('nav.skipToContent') }}</a>
    
    <header role="banner">
      <div class="container">
        <div class="header-content">
          <div class="logo" :aria-label="$t('nav.portal')">
            <span aria-hidden="true">🏛️</span>
            <span>{{ $t('nav.portal') }}</span>
          </div>
          <nav role="navigation" :aria-label="$t('nav.mainMenu')">
            <NuxtLink to="/" class="nav-link">{{ $t('nav.home') }}</NuxtLink>
            <NuxtLink to="/apply" class="nav-link">{{ $t('nav.apply') }}</NuxtLink>
            <LanguageSwitcher />
          </nav>
        </div>
      </div>
    </header>
    
    <main id="main-content" role="main">
      <div class="container">
        <slot />
      </div>
    </main>
    
    <footer role="contentinfo">
      <div class="container">
        <p>&copy; {{ currentYear }} {{ $t('footer.copyright') }}</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const { locale } = useI18n()
const { direction, textAlign } = useDirection(locale)
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding: var(--dga-spacing-8) 0;
}

.nav-link {
  margin-inline-end: var(--dga-spacing-4);
  padding: var(--dga-spacing-2) var(--dga-spacing-4);
  color: var(--dga-gray-700);
  font-weight: var(--dga-font-weight-medium);
  border-radius: var(--dga-radius-md);
  transition: all var(--dga-transition-fast);
}

.nav-link:hover,
.nav-link:focus {
  background-color: var(--dga-gray-100);
  color: var(--dga-primary);
  text-decoration: none;
}

.nav-link.router-link-active {
  color: var(--dga-primary);
  font-weight: var(--dga-font-weight-semibold);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--dga-spacing-4);
}

nav {
  display: flex;
  align-items: center;
  gap: var(--dga-spacing-4);
}
</style>

