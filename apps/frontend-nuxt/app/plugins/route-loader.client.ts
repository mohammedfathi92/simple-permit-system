export default defineNuxtPlugin(() => {
  if (process.server) return

  const router = useRouter()
  let bar = document.getElementById('route-progress-bar') as HTMLDivElement | null
  if (!bar) {
    bar = document.createElement('div')
    bar.id = 'route-progress-bar'
    document.body.appendChild(bar)
  }

  let timer: ReturnType<typeof setTimeout> | null = null

  const start = () => {
    if (!bar) return
    if (timer) clearTimeout(timer)
    bar.classList.add('active')
    bar.style.transition = 'none'
    bar.style.width = '0%'
    requestAnimationFrame(() => {
      if (!bar) return
      bar.style.transition = 'width 0.25s ease, opacity 0.3s ease'
      bar.style.width = '65%'
    })
  }

  const finish = () => {
    if (!bar) return
    bar.style.width = '100%'
    timer = setTimeout(() => {
      if (!bar) return
      bar.classList.remove('active')
      bar.style.width = '0%'
    }, 250)
  }

  router.beforeEach((to, from, next) => {
    start()
    next()
  })

  router.afterEach(() => {
    finish()
  })

  router.onError(() => {
    finish()
  })
})

