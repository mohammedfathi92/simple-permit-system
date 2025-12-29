<template>
  <div class="permit-details-page">
    <div v-if="pending" class="loading" role="status" aria-live="polite">
      <DetailsSkeleton />
    </div>

    <div v-else-if="error" class="message message-error" role="alert">
      <strong>{{ $t('pages.home.error') }}:</strong> {{ error }}
      <NuxtLink to="/" class="back-link">{{ $t('pages.details.back') }}</NuxtLink>
    </div>

    <div v-else-if="permit" class="permit-details">
      <header class="page-header">
        <NuxtLink to="/" class="back-link">{{ $t('pages.details.back') }}</NuxtLink>
        <h1>{{ $t('pages.details.title') }}</h1>
      </header>

      <div class="permit-content">
        <div class="permit-info-section">
          <div class="info-card">
            <h2>{{ $t('pages.details.info') }}</h2>
            
            <form v-if="isEditing" @submit.prevent="handleUpdate" class="edit-form">
              <div class="form-group">
                <label for="applicationName">{{ $t('pages.details.applicantName') }}:</label>
                <input
                  id="applicationName"
                  v-model="editForm.applicationName"
                  type="text"
                  required
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label for="applicantEmail">{{ $t('pages.details.applicantEmail') }}:</label>
                <input
                  id="applicantEmail"
                  v-model="editForm.applicantEmail"
                  type="email"
                  required
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label for="permitType">{{ $t('pages.details.permitType') }}:</label>
                <input
                  id="permitType"
                  v-model="editForm.permitType"
                  type="text"
                  required
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label for="applicationStatus">{{ $t('pages.details.status') }}:</label>
                <select
                  id="applicationStatus"
                  v-model="editForm.applicationStatus"
                  class="form-select"
                >
                  <option value="Pending">{{ $t('status.pending') }}</option>
                  <option value="Approved">{{ $t('status.approved') }}</option>
                  <option value="Rejected">{{ $t('status.rejected') }}</option>
                </select>
              </div>

              <div class="form-actions">
                <button type="submit" :disabled="updating" class="btn btn-primary">
                  {{ updating ? $t('pages.details.saving') : $t('pages.details.save') }}
                </button>
                <button type="button" @click="cancelEdit" class="btn btn-secondary">
                  {{ $t('pages.details.cancel') }}
                </button>
              </div>
            </form>

            <dl v-else class="permit-details-list">
              <div class="detail-item">
                <dt>{{ $t('pages.details.applicantName') }}:</dt>
                <dd>{{ permit.applicationName || permit.applicantName || $t('pages.details.notSpecified') }}</dd>
              </div>

              <div class="detail-item">
                <dt>{{ $t('pages.details.applicantEmail') }}:</dt>
                <dd>{{ permit.applicantEmail || $t('pages.details.notSpecified') }}</dd>
              </div>

              <div class="detail-item">
                <dt>{{ $t('pages.details.permitType') }}:</dt>
                <dd>{{ getPermitTypeText(permit.permitType) || permit.permitType || $t('pages.details.notSpecified') }}</dd>
              </div>

              <div class="detail-item">
                <dt>{{ $t('pages.details.status') }}:</dt>
                <dd>
                  <StatusBadge 
                    :status="permit.applicationStatus || permit.status || 'Pending'" 
                    :aria-label="`${$t('pages.details.status')}: ${getStatusText(permit.applicationStatus || permit.status || 'Pending')}`" 
                  />
                </dd>
              </div>

              <div class="detail-item">
                <dt>{{ $t('pages.details.submittedAt') }}:</dt>
                <dd>
                  <time :datetime="(permit.submittedAt || permit.createdAt)?.toString()">
                    {{ formatDate(permit.submittedAt || permit.createdAt) }}
                  </time>
                </dd>
              </div>

              <div class="detail-item">
                <dt>{{ $t('pages.details.permitId') }}:</dt>
                <dd class="permit-id">{{ permit.id }}</dd>
              </div>
            </dl>

            <div v-if="!isEditing" class="action-buttons">
              <button @click="startEdit" class="btn btn-primary">
                {{ $t('pages.details.edit') }}
              </button>
              <button @click="showStatusChange = true" class="btn btn-secondary">
                {{ $t('pages.details.changeStatus') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Status Change Modal -->
      <div v-if="showStatusChange" class="modal-overlay" @click="showStatusChange = false">
        <div class="modal-content" @click.stop>
          <h2>{{ $t('pages.details.changeStatus') }}</h2>
          <form @submit.prevent="handleStatusChange" class="status-form">
            <div class="form-group">
              <label for="newStatus">{{ $t('pages.details.newStatus') }}:</label>
              <select
                id="newStatus"
                v-model="newStatus"
                class="form-select"
                required
              >
                <option value="Pending">{{ $t('status.pending') }}</option>
                <option value="Approved">{{ $t('status.approved') }}</option>
                <option value="Rejected">{{ $t('status.rejected') }}</option>
              </select>
            </div>
            <div class="form-actions">
              <button type="submit" :disabled="updating" class="btn btn-primary">
                {{ updating ? $t('pages.details.saving') : $t('pages.details.save') }}
              </button>
              <button type="button" @click="showStatusChange = false" class="btn btn-secondary">
                {{ $t('pages.details.cancel') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import StatusBadge from '~/components/StatusBadge.vue'
import DetailsSkeleton from '~/components/skeletons/DetailsSkeleton.vue'

interface Permit {
  id: string
  applicationName?: string
  applicantName?: string
  applicantEmail?: string
  permitType: string
  applicationStatus?: string
  status?: string
  submittedAt?: string | Date
  createdAt?: string | Date
}

const route = useRoute()
const { t, locale } = useI18n()
const permitId = route.params.id as string

useHead({
  title: 'Permit Details'
})

// Fetch permit data
const { data: permitData, pending, error, refresh } = useFetch<Permit>(`/api/permits/${permitId}`)

const permit = computed(() => permitData.value)

// Edit state
const isEditing = ref(false)
const showStatusChange = ref(false)
const updating = ref(false)

const editForm = ref({
  applicationName: '',
  applicantEmail: '',
  permitType: '',
  applicationStatus: 'Pending'
})

const newStatus = ref('Pending')

// Initialize edit form when permit is loaded
watch(permit, (newPermit) => {
  if (newPermit && !isEditing.value) {
    editForm.value = {
      applicationName: newPermit.applicationName || newPermit.applicantName || '',
      applicantEmail: newPermit.applicantEmail || '',
      permitType: newPermit.permitType || '',
      applicationStatus: newPermit.applicationStatus || newPermit.status || 'Pending'
    }
    newStatus.value = newPermit.applicationStatus || newPermit.status || 'Pending'
  }
}, { immediate: true })

// Start editing
const startEdit = () => {
  if (permit.value) {
    editForm.value = {
      applicationName: permit.value.applicationName || permit.value.applicantName || '',
      applicantEmail: permit.value.applicantEmail || '',
      permitType: permit.value.permitType || '',
      applicationStatus: permit.value.applicationStatus || permit.value.status || 'Pending'
    }
    isEditing.value = true
  }
}

// Cancel editing
const cancelEdit = () => {
  isEditing.value = false
  if (permit.value) {
    editForm.value = {
      applicationName: permit.value.applicationName || permit.value.applicantName || '',
      applicantEmail: permit.value.applicantEmail || '',
      permitType: permit.value.permitType || '',
      applicationStatus: permit.value.applicationStatus || permit.value.status || 'Pending'
    }
  }
}

// Handle form update
const handleUpdate = async () => {
  if (!permit.value) return

  updating.value = true
  try {
    await $fetch(`/api/permits/${permitId}`, {
      method: 'PATCH',
      body: editForm.value
    })
    
    await refresh()
    isEditing.value = false
  } catch (err: any) {
    console.error('Error updating permit:', err)
    alert('حدث خطأ أثناء تحديث الطلب: ' + (err.message || 'خطأ غير معروف'))
  } finally {
    updating.value = false
  }
}

// Handle status change
const handleStatusChange = async () => {
  if (!permit.value) return

  updating.value = true
  try {
    await $fetch(`/api/permits/${permitId}`, {
      method: 'PATCH',
      body: {
        applicationStatus: newStatus.value
      }
    })
    
    await refresh()
    showStatusChange.value = false
  } catch (err: any) {
    console.error('Error updating status:', err)
    alert('حدث خطأ أثناء تحديث الحالة: ' + (err.message || 'خطأ غير معروف'))
  } finally {
    updating.value = false
  }
}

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
.permit-details-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--dga-spacing-6);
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

.back-link {
  display: inline-block;
  margin-bottom: var(--dga-spacing-4);
  color: var(--dga-primary);
  text-decoration: none;
  font-weight: var(--dga-font-weight-medium);
  transition: color var(--dga-transition-fast);
}

.back-link:hover {
  color: var(--dga-primary-dark);
  text-decoration: underline;
}

.permit-content {
  display: grid;
  gap: var(--dga-spacing-6);
}

.info-card {
  background: white;
  border-radius: var(--dga-radius-lg);
  padding: var(--dga-spacing-6);
  box-shadow: var(--dga-shadow-sm);
}

.info-card h2 {
  margin-bottom: var(--dga-spacing-6);
  color: var(--dga-gray-900);
  font-size: var(--dga-font-size-xl);
}

.permit-details-list {
  display: flex;
  flex-direction: column;
  gap: var(--dga-spacing-4);
  margin: 0;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: var(--dga-spacing-2);
  padding: var(--dga-spacing-4);
  background: var(--dga-gray-50);
  border-radius: var(--dga-radius-md);
}

.detail-item dt {
  font-size: var(--dga-font-size-sm);
  font-weight: var(--dga-font-weight-semibold);
  color: var(--dga-gray-600);
}

.detail-item dd {
  margin: 0;
  color: var(--dga-gray-900);
  font-size: var(--dga-font-size-base);
}

.permit-id {
  font-family: monospace;
  font-size: var(--dga-font-size-sm);
  color: var(--dga-gray-600);
}

.action-buttons {
  display: flex;
  gap: var(--dga-spacing-4);
  margin-top: var(--dga-spacing-6);
  flex-wrap: wrap;
}

.btn {
  padding: var(--dga-spacing-3) var(--dga-spacing-6);
  border-radius: var(--dga-radius-md);
  border: none;
  font-size: var(--dga-font-size-base);
  font-weight: var(--dga-font-weight-medium);
  cursor: pointer;
  transition: all var(--dga-transition-fast);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: var(--dga-primary);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--dga-primary-dark);
}

.btn-secondary {
  background-color: var(--dga-gray-200);
  color: var(--dga-gray-900);
}

.btn-secondary:hover:not(:disabled) {
  background-color: var(--dga-gray-300);
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: var(--dga-spacing-4);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--dga-spacing-2);
}

.form-group label {
  font-weight: var(--dga-font-weight-semibold);
  color: var(--dga-gray-700);
}

.form-input,
.form-select {
  padding: var(--dga-spacing-3);
  border: 1px solid var(--dga-gray-300);
  border-radius: var(--dga-radius-md);
  font-size: var(--dga-font-size-base);
  transition: border-color var(--dga-transition-fast);
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: var(--dga-primary);
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.form-actions {
  display: flex;
  gap: var(--dga-spacing-4);
  margin-top: var(--dga-spacing-4);
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: var(--dga-radius-lg);
  padding: var(--dga-spacing-6);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h2 {
  margin-bottom: var(--dga-spacing-6);
  color: var(--dga-gray-900);
}

.status-form {
  display: flex;
  flex-direction: column;
  gap: var(--dga-spacing-4);
}

.loading,
.message {
  text-align: center;
  padding: var(--dga-spacing-8);
}

.message-error {
  color: var(--dga-error);
}

@media (min-width: 768px) {
  .detail-item {
    flex-direction: row;
    align-items: baseline;
  }
  
  .detail-item dt {
    min-width: 200px;
  }
}
</style>

