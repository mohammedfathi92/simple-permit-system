<template>
  <span 
    :class="['status-badge', `status-${normalizedStatus}`]"
    :aria-label="ariaLabel"
    role="status"
  >
    <span aria-hidden="true">{{ statusIcon }}</span>
    <span>{{ statusText }}</span>
  </span>
</template>

<script setup lang="ts">
interface Props {
  status?: string
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  status: 'Pending',
  ariaLabel: undefined
})

const { t } = useI18n()

const normalizedStatus = computed(() => {
  if (!props.status) return 'unknown'
  return props.status.toLowerCase().replace(/[_\s]/g, '-')
})

const statusText = computed(() => {
  const statusKey = normalizedStatus.value
  const translationKey = `status.${statusKey}`
  const translated = t(translationKey)
  if (translated !== translationKey) {
    return translated
  }
  return props.status || 'Pending'
})

// Status icons for visual clarity
const statusIcon = computed(() => {
  const iconMap: Record<string, string> = {
    'pending': '⏳',
    'in-review': '🔍',
    'in_review': '🔍',
    'approved': '✅',
    'rejected': '❌'
  }
  return iconMap[normalizedStatus.value] || '•'
})
</script>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--dga-spacing-2);
  padding: var(--dga-spacing-2) var(--dga-spacing-4);
  font-size: var(--dga-font-size-sm);
  font-weight: var(--dga-font-weight-semibold);
  border-radius: var(--dga-radius-full);
  white-space: nowrap;
  border: 1px solid;
  transition: all var(--dga-transition-fast);
}

.status-badge span[aria-hidden="true"] {
  font-size: var(--dga-font-size-base);
  line-height: 1;
}

/* Status colors following DGA design system */
.status-pending {
  background-color: var(--dga-status-pending-bg);
  color: var(--dga-status-pending);
  border-color: var(--dga-status-pending);
}

.status-approved {
  background-color: var(--dga-status-approved-bg);
  color: var(--dga-status-approved);
  border-color: var(--dga-status-approved);
}

.status-rejected {
  background-color: var(--dga-status-rejected-bg);
  color: var(--dga-status-rejected);
  border-color: var(--dga-status-rejected);
}

.status-in-review {
  background-color: var(--dga-status-in-review-bg);
  color: var(--dga-status-in-review);
  border-color: var(--dga-status-in-review);
}
</style>

