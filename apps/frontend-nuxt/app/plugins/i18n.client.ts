export default defineNuxtPlugin(() => {
  const { $i18n } = useNuxtApp()

  watch($i18n.locale, (newLocale) => {
    if (process.client) {
      const html = document.documentElement
      html.setAttribute('dir', newLocale === 'ar' ? 'rtl' : 'ltr')
      html.setAttribute('lang', newLocale)
    }
  }, { immediate: true })
})

