<template>
  <article class="card permit-card" :aria-labelledby="`permit-${permit.id}-title`">
    <NuxtLink :to="`/permits/${permit.id}`" class="permit-link">
      <div class="card-header permit-header">
      <h3 class="card-title" :id="`permit-${permit.id}-title`">
        {{ permit.applicationName || permit.applicantName || $t('pages.details.notSpecified') }}
      </h3>
        <StatusBadge :status="permit.applicationStatus || permit.status || 'Pending'" :aria-label="`حالة الطلب: ${getStatusText(permit.applicationStatus || permit.status || 'Pending')}`" />
      </div>
    </NuxtLink>
    
    <div class="card-body permit-body">
      <dl class="permit-details">
        <div class="detail-item">
          <dt>{{ $t('pages.details.permitType') }}:</dt>
          <dd>{{ getPermitTypeText(permit.permitType) || $t('pages.details.notSpecified') }}</dd>
        </div>
        
        <div class="detail-item">
          <dt>{{ $t('pages.apply.description') }}:</dt>
          <dd>{{ permit.description || $t('pages.details.noDescription') }}</dd>
        </div>
        
        <div class="detail-item">
          <dt>{{ $t('pages.details.submittedAt') }}:</dt>
          <dd>
            <time :datetime="permit.submittedAt || permit.createdAt">
              {{ formatDate(permit.submittedAt || permit.createdAt) }}
            </time>
          </dd>
        </div>
      </dl>
    </div>
  </article>
</template>

<script setup lang="ts">
interface Permit {
  id: string
  applicationName?: string
  applicantName?: string
  applicantEmail?: string
  permitType: string
  description?: string
  applicationStatus?: string
  status?: string
  submittedAt?: string | Date
  createdAt?: string | Date
}

interface Props {
  permit: Permit
}

const props = defineProps<Props>()

const { t, locale } = useI18n()

const formatDate = (date: string | Date | undefined) => {
  if (!date) return t('pages.details.notSpecified')
  const dateObj = typeof date === 'string' ? new Date(date) : date
  const localeCode = locale.value === 'ar' ? 'ar-SA' : 'en-US'
  return dateObj.toLocaleDateString(localeCode, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getPermitTypeText = (type: string) => {
  if (!type) return ''
  
  const normalizedType = type.trim()
  
  const arabicToKey: Record<string, string> = {
    'تصريح بناء': 'construction',
    'تصريح تجاري': 'commercial',
    'تصريح سكني': 'residential',
    'تصريح فعالية': 'event',
    'تصريح موقف': 'parking'
  }
  
  const mappedKey = arabicToKey[normalizedType]
  if (mappedKey) {
    return t(`permitTypes.${mappedKey}`)
  }
  
  const hasArabicChars = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(normalizedType)
  if (hasArabicChars) {
    return normalizedType
  }
  
  const typeKey = normalizedType.toLowerCase()
  const translationKey = `permitTypes.${typeKey}`
  const translated = t(translationKey)
  
  if (translated !== translationKey) {
    return translated
  }
  
  return normalizedType
}

const getStatusText = (status: string | undefined) => {
  if (!status) return t('pages.details.notSpecified')
  const statusKey = status.toLowerCase()
  const translationKey = `status.${statusKey}`
  const translated = t(translationKey)
  if (translated !== translationKey) {
    return translated
  }
  return status
}
</script>

<style scoped>
.permit-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: transform var(--dga-transition-fast), box-shadow var(--dga-transition-fast);
}

.permit-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.permit-link {
  text-decoration: none;
  color: inherit;
  display: block;
  width: 100%;
}

.permit-header {
  margin-bottom: var(--dga-spacing-4);
}

.permit-body {
  flex: 1;
}

.permit-details {
  display: flex;
  flex-direction: column;
  gap: var(--dga-spacing-4);
  margin: 0;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: var(--dga-spacing-1);
}

.detail-item dt {
  font-size: var(--dga-font-size-sm);
  font-weight: var(--dga-font-weight-semibold);
  color: var(--dga-gray-600);
  margin-bottom: var(--dga-spacing-1);
}

.detail-item dd {
  margin: 0;
  color: var(--dga-gray-800);
  line-height: var(--dga-line-height-relaxed);
}

.detail-item dd time {
  font-weight: var(--dga-font-weight-medium);
}

@media (min-width: 768px) {
  .detail-item {
    flex-direction: row;
    align-items: baseline;
  }
  
  .detail-item dt {
    min-width: 120px;
    margin-bottom: 0;
  }
}
</style>

