<template>
  <div class="language-switcher">
    <button
      @click="toggleLanguage"
      class="lang-btn"
      :aria-label="currentLanguage === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'"
      :title="currentLanguage === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'"
    >
      <span v-if="currentLanguage === 'ar'">EN</span>
      <span v-else>عربي</span>
    </button>
  </div>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()

const currentLanguage = computed(() => locale.value)

const toggleLanguage = () => {
  const newLocale = currentLanguage.value === 'ar' ? 'en' : 'ar'
  setLocale(newLocale)
}
</script>

<style scoped>
.language-switcher {
  display: flex;
  align-items: center;
}

.lang-btn {
  padding: var(--dga-spacing-2) var(--dga-spacing-4);
  background-color: var(--dga-gray-100);
  border: 1px solid var(--dga-gray-300);
  border-radius: var(--dga-radius-md);
  color: var(--dga-gray-700);
  font-weight: var(--dga-font-weight-medium);
  font-size: var(--dga-font-size-sm);
  cursor: pointer;
  transition: all var(--dga-transition-fast);
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.lang-btn:hover {
  background-color: var(--dga-gray-200);
  border-color: var(--dga-primary);
  color: var(--dga-primary);
}

.lang-btn:focus-visible {
  outline: 2px solid var(--dga-primary);
  outline-offset: 2px;
}
</style>

