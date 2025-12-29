import type { Ref } from 'vue'

export const useDirection = (locale: Ref<string>) => {
  const direction = computed(() => {
    return locale.value === 'ar' ? 'rtl' : 'ltr'
  })
  
  const textAlign = computed(() => {
    return locale.value === 'ar' ? 'right' : 'left'
  })
  
  return {
    direction,
    textAlign
  }
}

