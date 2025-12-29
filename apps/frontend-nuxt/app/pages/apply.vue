<template>
  <div class="page-apply">
    <header class="page-header">
      <h1>{{ $t('pages.apply.title') }}</h1>
      <p class="page-description">{{ $t('pages.apply.description') }}</p>
    </header>
    
    <section class="form-section">
      <form @submit.prevent="submitPermit" novalidate :aria-label="$t('pages.apply.title')">
        <div class="form-group">
          <label for="applicantName" class="required">{{ $t('pages.apply.applicantName') }}</label>
          <input 
            id="applicantName" 
            v-model="formData.applicantName" 
            type="text" 
            required
            aria-required="true"
            aria-describedby="applicantName-hint"
            :aria-invalid="submitError && !formData.applicantName"
          />
          <span id="applicantName-hint" class="field-hint">{{ $t('pages.apply.applicantNameHint') }}</span>
        </div>

        <div class="form-group">
          <label for="applicantEmail" class="required">{{ $t('pages.details.applicantEmail') }}</label>
          <input 
            id="applicantEmail" 
            v-model="formData.applicantEmail" 
            type="email" 
            required
            aria-required="true"
            :aria-invalid="submitError && !formData.applicantEmail"
          />
        </div>
        
        <div class="form-group">
          <label for="permitType" class="required">{{ $t('pages.apply.permitType') }}</label>
          <select 
            id="permitType" 
            v-model="formData.permitType" 
            required
            aria-required="true"
            aria-describedby="permitType-hint"
            :aria-invalid="submitError && !formData.permitType"
          >
            <option value="" disabled>{{ $t('pages.apply.selectPermitType') }}</option>
            <option value="construction">{{ $t('permitTypes.construction') }}</option>
            <option value="commercial">{{ $t('permitTypes.commercial') }}</option>
            <option value="residential">{{ $t('permitTypes.residential') }}</option>
            <option value="event">{{ $t('permitTypes.event') }}</option>
            <option value="parking">{{ $t('permitTypes.parking') }}</option>
            <option value="other">{{ $t('permitTypes.other') }}</option>
          </select>
          <span id="permitType-hint" class="field-hint">{{ $t('pages.apply.permitTypeHint') }}</span>
        </div>
        
        <div class="form-group">
          <label for="description" class="required">{{ $t('pages.apply.description') }}</label>
          <textarea 
            id="description" 
            v-model="formData.description" 
            rows="6"
            required
            aria-required="true"
            aria-describedby="description-hint"
            :aria-invalid="submitError && !formData.description"
          ></textarea>
          <span id="description-hint" class="field-hint">{{ $t('pages.apply.descriptionHint') }}</span>
        </div>
        
        <div v-if="submitError" class="message message-error" role="alert" aria-live="assertive">
          <strong>{{ $t('pages.apply.error') }}:</strong> {{ submitError }}
        </div>
        
        <div v-if="submitSuccess" class="message message-success" role="alert" aria-live="polite">
          <strong>{{ $t('pages.apply.success') }}</strong>
        </div>
        
        <div class="form-actions">
          <button 
            type="submit" 
            class="btn btn-primary"
            :disabled="isSubmitting"
            :aria-busy="isSubmitting"
          >
            <span v-if="isSubmitting" aria-hidden="true">⏳</span>
            {{ isSubmitting ? $t('pages.apply.submitting') : $t('pages.apply.submit') }}
          </button>
          
          <NuxtLink to="/" class="btn btn-secondary">
            {{ $t('pages.details.cancel') }}
          </NuxtLink>
        </div>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
// Form submission using API Gateway - no direct backend calls
// Uses $fetch to POST to /api/permits (Nuxt server route)

interface PermitFormData {
  applicantName: string
  applicantEmail: string
  permitType: string
  description: string
}

// Composable must be called at top level of setup
const router = useRouter()

useHead({
  title: 'Submit Permit Application'
})

const formData = ref<PermitFormData>({
  applicantName: '',
  applicantEmail: '',
  permitType: '',
  description: ''
})

const isSubmitting = ref(false)
const submitError = ref<string | null>(null)
const submitSuccess = ref(false)

const submitPermit = async () => {
  isSubmitting.value = true
  submitError.value = null
  submitSuccess.value = false
  
  try {
    // Call API Gateway route (not direct backend)
    await $fetch('/api/permits', {
      method: 'POST',
      body: formData.value
    })
    
    submitSuccess.value = true
    
    // Reset form
    formData.value = {
      applicantName: '',
      permitType: '',
      description: ''
    }
    
    // Redirect to home page after successful submission
    setTimeout(() => {
      router.push('/')
    }, 2000)
  } catch (error: any) {
    submitError.value = error.data?.message || error.message || 'Failed to submit permit application'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.page-apply {
  max-width: 800px;
  margin: 0 auto;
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

.form-section {
  background-color: var(--dga-white);
  padding: var(--dga-spacing-8);
  border-radius: var(--dga-radius-lg);
  box-shadow: var(--dga-shadow-md);
}

.field-hint {
  display: block;
  font-size: var(--dga-font-size-sm);
  color: var(--dga-gray-500);
  margin-top: var(--dga-spacing-1);
}

.form-actions {
  display: flex;
  gap: var(--dga-spacing-4);
  margin-top: var(--dga-spacing-8);
  flex-direction: row-reverse; /* RTL: primary button on right */
}

@media (max-width: 767px) {
  .form-section {
    padding: var(--dga-spacing-6);
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .form-actions .btn {
    width: 100%;
  }
}
</style>

