<template>
  <div class="page-index">
    <header class="page-header">
      <h1>{{ $t('pages.home.title') }}</h1>
      <p class="page-description">{{ $t('pages.home.description') }}</p>
    </header>
    
    <div v-if="pending" class="loading" role="status" aria-live="polite">
      <CardSkeleton v-for="n in 3" :key="n" />
    </div>
    
    <div v-else-if="error" class="message message-error" role="alert">
      <strong>{{ $t('pages.home.error') }}:</strong> {{ error }}
    </div>
    
    <section v-else-if="permits && permits.length > 0" class="permits-list" :aria-label="$t('pages.home.title')">
      <PermitCard 
        v-for="permit in permits" 
        :key="permit.id" 
        :permit="permit"
        :aria-label="`${$t('pages.home.title')} - ${permit.applicationName || permit.applicantName || $t('pages.details.notSpecified')}`"
      />
    </section>
    
    <div v-else class="empty-state" role="status">
      <p>{{ $t('pages.home.empty') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Fetch permits using Nuxt's useFetch - calls API Gateway at /api/permits
// No direct backend API calls from client
const { data, pending, error } = useFetch('/api/permits')
import CardSkeleton from '~/components/skeletons/CardSkeleton.vue'

useHead({
  title: 'Permit Applications'
})

// Extract permits array from response
const permits = computed(() => {
  if (!data.value) return []
  // Handle both array response and object with data property
  return Array.isArray(data.value) ? data.value : (data.value.data || [])
})
</script>

<style scoped>
.page-index {
  max-width: 100%;
  padding: var(--dga-spacing-6) 0;
}

.page-header {
  margin-bottom: var(--dga-spacing-8);
  padding: var(--dga-spacing-6);
  padding-bottom: var(--dga-spacing-6);
  border-bottom: 2px solid var(--dga-gray-200);
  background-color: var(--dga-white);
  border-radius: var(--dga-radius-lg);
  box-shadow: var(--dga-shadow-sm);
}

@media (min-width: 768px) {
  .page-header {
    padding: var(--dga-spacing-8);
    padding-bottom: var(--dga-spacing-6);
  }
}

@media (min-width: 1024px) {
  .page-header {
    padding: var(--dga-spacing-10);
    padding-bottom: var(--dga-spacing-6);
  }
}

.page-description {
  color: var(--dga-gray-600);
  font-size: var(--dga-font-size-lg);
  margin-bottom: 0;
}

.permits-list {
  display: grid;
  gap: var(--dga-spacing-6);
  padding-top: var(--dga-spacing-4);
}

.loading,
.message,
.empty-state {
  padding: var(--dga-spacing-8);
  text-align: center;
}

@media (min-width: 768px) {
  .page-index {
    padding: var(--dga-spacing-8) 0;
  }
  
  .permits-list {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--dga-spacing-8);
  }
}

@media (min-width: 1024px) {
  .page-index {
    padding: var(--dga-spacing-10) 0;
  }
  
  .permits-list {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--dga-spacing-8);
  }
}
</style>

