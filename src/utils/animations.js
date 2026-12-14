import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Evaluate a normalized cubic-bezier(x1, y1, x2, y2) curve at t in [0, 1].
 * Used to match the reference Push-Back Stack ease cubic-bezier(0.5, 0, 1, 0.5).
 */
function cubicBezier(x1, y1, x2, y2) {
  return (t) => {
    const clamped = Math.max(0, Math.min(1, t))
    if (clamped <= 0) return 0
    if (clamped >= 1) return 1

    const sampleX = (u) =>
      3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u
    const sampleDX = (u) =>
      3 * (1 - u) * (1 - u) * x1 +
      6 * (1 - u) * u * (x2 - x1) +
      3 * u * u * (1 - x2)
    const sampleY = (u) =>
      3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u

    let u = clamped
    for (let i = 0; i < 6; i += 1) {
      const err = sampleX(u) - clamped
      const dx = sampleDX(u)
      if (Math.abs(dx) < 1e-6) break
      u -= err / dx
      u = Math.max(0, Math.min(1, u))
    }
    return sampleY(u)
  }
}

const pushBackEase = cubicBezier(0.5, 0, 1, 0.5)
const cssEase = cubicBezier(0.25, 0.1, 0.25, 1)
const cssEaseOut = cubicBezier(0, 0, 0.58, 1)
const cssEaseInOut = cubicBezier(0.42, 0, 0.58, 1)

function getDockLiftY() {
  const width = window.innerWidth
  if (width >= 992) return -182
  if (width >= 576) return -133
  return -210
}

function getPinkHiddenYPercent() {
  const width = window.innerWidth
  return width >= 576 && width < 992 ? 85 : 150
}

/**
 * Drive a paused GSAP timeline with Kirki's exact exponential progress
 * smoothing (alpha = 0.1 at 60Hz, normalized across display refresh rates)
 * so mouse-wheel scrolling and post-wheel coasting match the live site.
 */
function createSmoothedScrollTimeline({
  trigger,
  start,
  end,
  onUpdate,
  buildTimeline,
  smooth = 0.1,
}) {
  const tl = gsap.timeline({ paused: true, onUpdate })
  buildTimeline(tl)

  let current = 0
  let target = 0
  let active = false
  let initialized = false

  const st = ScrollTrigger.create({
    trigger,
    start,
    end,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      target = self.progress
      active = true
    },
    onRefresh: (self) => {
      target = self.progress
      if (!initialized) {
        current = target
        tl.progress(current)
        onUpdate?.()
      } else {
        active = true
      }
    },
  })

  target = st.progress
  current = target
  tl.progress(current)
  onUpdate?.()
  initialized = true

  const onTick = () => {
    if (!active) return
    const delta = target - current
    if (Math.abs(delta) < 1e-4) {
      current = target
      tl.progress(current)
      onUpdate?.()
      active = false
      return
    }
    const frames = Math.min(gsap.ticker.deltaRatio(60) || 1, 3)
    const alpha = 1 - Math.pow(1 - smooth, frames)
    current += delta * alpha
    tl.progress(current)
    onUpdate?.()
  }

  gsap.ticker.add(onTick)

  return () => {
    gsap.ticker.remove(onTick)
    st.kill()
    tl.kill()
  }
}

/**
 * Keep the two cloned marquee groups synced from the canonical group while
 * stripping any data-editable attributes so only canonical elements are editable.
 */
function initMarquee() {
  const viewport = document.querySelector('[data-anim="testimonials-marquee"]')
  const track = document.querySelector('[data-anim="testimonials-track"]')
  const canonical = document.querySelector('[data-anim="testimonials-canonical"]')
  const clones = Array.from(document.querySelectorAll('[data-anim="testimonials-clone"]'))

  if (!viewport || !track || !canonical || clones.length === 0) {
    return () => { }
  }

  const syncClones = () => {
    clones.forEach((clone) => {
      clone.innerHTML = canonical.innerHTML
      clone.querySelectorAll('[data-editable]').forEach((node) => {
        node.removeAttribute('data-editable')
      })
      clone.querySelectorAll('img').forEach((img) => {
        img.setAttribute('loading', 'eager')
      })
    })
  }

  syncClones()

  let loopWidth = canonical.getBoundingClientRect().width + 20
  const measureLoopWidth = () => {
    const firstCardGroup = canonical.getBoundingClientRect().width
    const style = window.getComputedStyle(track)
    const gap = parseFloat(style.columnGap || style.gap || '20') || 20
    if (firstCardGroup > 0) {
      loopWidth = firstCardGroup + gap
    }
  }

  measureLoopWidth()

  let offset = 0
  let isDragging = false
  let dragStartX = 0
  let dragStartOffset = 0
  let lastTime = performance.now()
  let rafId = null

  const wrapOffset = () => {
    if (loopWidth <= 0) return
    while (offset <= -loopWidth) offset += loopWidth
    while (offset > 0) offset -= loopWidth
  }

  const applyTransform = () => {
    track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`
  }

  const tick = (now) => {
    const dt = Math.min((now - lastTime) / 1000, 0.1)
    lastTime = now
    if (!isDragging) {
      // Reference ticker speed: 10% -> 50 px/sec
      offset -= 50 * dt
      wrapOffset()
      applyTransform()
    }
    rafId = window.requestAnimationFrame(tick)
  }

  rafId = window.requestAnimationFrame(tick)

  const onPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return
    isDragging = true
    dragStartX = event.clientX
    dragStartOffset = offset
    viewport.classList.add('is-dragging')
    if (viewport.setPointerCapture && event.pointerId !== undefined) {
      try {
        viewport.setPointerCapture(event.pointerId)
      } catch {
        // Ignore synthetic pointer events without active pointer id
      }
    }
  }

  const onPointerMove = (event) => {
    if (!isDragging) return
    const delta = event.clientX - dragStartX
    offset = dragStartOffset + delta
    wrapOffset()
    applyTransform()
  }

  const stopDrag = (event) => {
    if (!isDragging) return
    isDragging = false
    viewport.classList.remove('is-dragging')
    if (viewport.releasePointerCapture && event?.pointerId !== undefined) {
      try {
        viewport.releasePointerCapture(event.pointerId)
      } catch {
        // Ignore if capture already released
      }
    }
  }

  const onResize = () => {
    measureLoopWidth()
    wrapOffset()
    applyTransform()
  }

  const observer = new MutationObserver(() => {
    syncClones()
    window.requestAnimationFrame(onResize)
  })
  observer.observe(canonical, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
  })

  viewport.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', stopDrag)
  window.addEventListener('pointercancel', stopDrag)
  window.addEventListener('resize', onResize, { passive: true })

  return () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId)
    observer.disconnect()
    viewport.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', stopDrag)
    window.removeEventListener('pointercancel', stopDrag)
    window.removeEventListener('resize', onResize)
    track.style.transform = ''
  }
}

/**
 * Replicate reference Push-Back Stack sticky card behavior:
 * top offset = 5vh, closing progress 70% -> 100% scales card 1.0 -> 0.7
 * using cubic-bezier(0.5, 0, 1, 0.5) with smooth damping.
 */
function initPushBackStack() {
  const stack = document.querySelector('[data-anim="features-stack"]')
  if (!stack) return () => { }

  const items = Array.from(stack.querySelectorAll('.features-stack-item'))
  if (items.length === 0) return () => { }

  const damping = 1 / (1 + 0.25 * 10) // smoothing 10% -> ~0.2857 per frame
  const state = items.map((el, index) => ({
    el,
    index,
    naturalTop: 0,
    stickyTop: 0,
    progress: 0,
    desired: 0,
  }))

  let rafId = null

  const measure = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0
    const vh = window.innerHeight || 1
    const stickyTopPx = 0.05 * vh

    state.forEach((item) => {
      item.el.style.position = 'static'
      item.el.style.transform = 'none'
    })

    state.forEach((item) => {
      const rect = item.el.getBoundingClientRect()
      item.naturalTop = rect.top + scrollY
      item.stickyTop = stickyTopPx
    })

    state.forEach((item, idx) => {
      item.el.style.position = 'sticky'
      item.el.style.top = `${stickyTopPx}px`
      item.el.style.bottom = 'auto'
      item.el.style.zIndex = String(idx + 1)
      item.el.style.transformOrigin = '50% 50%'
    })
  }

  const computeDesired = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0
    const vh = window.innerHeight || 1
    state.forEach((item) => {
      const viewportTop = item.naturalTop - scrollY
      const raw = (vh - viewportTop) / Math.max(vh - item.stickyTop, 1)
      item.desired = Math.max(0, Math.min(1, raw))
    })
  }

  const applyTransforms = (snap = false) => {
    let settled = true
    state.forEach((item) => {
      if (snap) {
        item.progress = item.desired
      } else {
        item.progress += (item.desired - item.progress) * damping
        if (Math.abs(item.desired - item.progress) < 5e-4) {
          item.progress = item.desired
        } else {
          settled = false
        }
      }

      const pct = item.progress * 100
      let scale = 1
      if (pct > 70) {
        const localT = Math.max(0, Math.min(1, (pct - 70) / 30))
        const eased = pushBackEase(localT)
        scale = 1 - 0.3 * eased
      }
      item.el.style.transform = scale < 0.9999 ? `scale(${scale.toFixed(4)})` : 'none'
    })
    return settled
  }

  const step = () => {
    computeDesired()
    const done = applyTransforms(false)
    rafId = done ? null : window.requestAnimationFrame(step)
  }

  const onScroll = () => {
    computeDesired()
    if (rafId === null) {
      rafId = window.requestAnimationFrame(step)
    }
  }

  const onResize = () => {
    measure()
    computeDesired()
    applyTransforms(true)
  }

  measure()
  computeDesired()
  applyTransforms(true)

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })

  return () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    state.forEach((item) => {
      item.el.style.position = ''
      item.el.style.top = ''
      item.el.style.bottom = ''
      item.el.style.zIndex = ''
      item.el.style.transformOrigin = ''
      item.el.style.transform = ''
    })
  }
}

export function initHomeAnimations() {
  const cleanups = []
  cleanups.push(initMarquee())
  cleanups.push(initPushBackStack())

  const ctx = gsap.context(() => {
    /* 1. Reference home entrance. The headline is visible throughout. */
    const entranceMedia = gsap.matchMedia()
    entranceMedia.add('(prefers-reduced-motion: no-preference)', () => {
      const entrance = gsap.timeline()
      const brand = document.querySelector('[data-anim="hero-brand"]')
      const logo = document.querySelector('[data-anim="hero-logo"]')

      if (brand) {
        entrance
          .fromTo(brand, { x: 25 }, { x: 0, duration: 0.4, ease: cssEaseOut }, 0.05)
          .fromTo(brand, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: cssEase }, 0.05)
      }
      if (logo) {
        entrance
          .fromTo(logo, { scale: 1.2 }, { scale: 1, duration: 0.5, ease: cssEase }, 0.1)
          .fromTo(logo, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: cssEase }, 0.1)
      }

      // Animate the assembly independently of its parent scroll transform.
      for (const [name, delay] of [
        ['hero-benefit', 0.3],
        ['hero-stats', 0.4],
        ['how-phone-assembly', 0.5],
      ]) {
        const element = document.querySelector(`[data-anim="${name}"]`)
        if (!element) continue
        entrance
          .fromTo(element, { y: 25 }, { y: 0, duration: 0.4, ease: cssEaseOut }, delay)
          .fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: cssEase }, delay)
      }
    })
    cleanups.push(() => entranceMedia.revert())

    /* 2. Hero Phone & How It Works Scrubbed Scroll Sequences */
    const hero = document.querySelector('[data-anim="hero-section"]')
    const mover = document.querySelector('[data-anim="how-phone-mover"]')
    const screen1 = document.querySelector('[data-anim="how-screen-1"]')
    const screen2 = document.querySelector('[data-anim="how-screen-2"]')
    const screen3 = document.querySelector('[data-anim="how-screen-3"]')
    const howTrack = document.querySelector('[data-anim="how-track"]')
    const howStepsTrack = document.querySelector('[data-anim="how-steps-track"]')

    const mm = gsap.matchMedia()

    const addHeroScreens = (tl, s1, s2, s3) => {
      if (screen1) {
        tl.set(screen1, { opacity: 0 }, 0).to(
          screen1,
          { opacity: 1, duration: 0.015, ease: 'none' },
          s1
        )
      }
      if (screen2) {
        tl.set(screen2, { opacity: 0 }, 0).to(
          screen2,
          { opacity: 1, duration: 0.015, ease: 'none' },
          s2
        )
      }
      if (screen3) {
        tl.set(screen3, { opacity: 0 }, 0).to(
          screen3,
          { opacity: 1, duration: 0.015, ease: 'none' },
          s3
        )
      }
    }

    const applyMoverState = (s) => {
      if (!mover) return
      mover.style.transform = `translateX(${s.xPct}%) translateY(${s.yPx}px) rotateX(${s.rx}deg) rotateY(${s.ry}deg) rotateZ(${s.rz}deg) scale(${s.scale})`
      mover.style.opacity = String(s.opacity)
    }

    const clearMover = () => {
      if (!mover) return
      mover.style.transform = ''
      mover.style.opacity = ''
    }

    // Desktop >= 992px
    mm.add('(min-width: 992px)', () => {
      const disposers = []

      if (hero && mover) {
        const s = { xPct: -70, yPx: -690, rx: 12, ry: 0.8, rz: -3, scale: 1, opacity: 1 }
        disposers.push(
          createSmoothedScrollTimeline({
            trigger: hero,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: () => applyMoverState(s),
            buildTimeline: (heroTl) => {
              heroTl.to(
                s,
                { xPct: 0, yPx: 100, rx: 0, ry: 0, rz: 0, duration: 0.65, ease: 'none' },
                0
              )
              heroTl.to(s, { scale: 0.85, duration: 1.0, ease: 'none' }, 0)
              addHeroScreens(heroTl, 0.59, 0.75, 0.87)
            },
          })
        )
        disposers.push(clearMover)
      }

      if (howTrack && howStepsTrack) {
        disposers.push(
          createSmoothedScrollTimeline({
            trigger: howTrack,
            start: 'top top',
            end: 'bottom bottom',
            buildTimeline: (stepsTl) => {
              stepsTl
                .fromTo(
                  howStepsTrack,
                  { y: 0, yPercent: 0 },
                  { y: 0, yPercent: -90, duration: 0.9, ease: 'none' },
                  0
                )
                .to({}, { duration: 0.1 }, 0.9)
            },
          })
        )
      }

      // Stats desktop parallax-in (startPosition: middle -> top center, endPosition: bottom -> bottom bottom)
      const statsSection = document.querySelector('[data-anim="stats-section"]')
      const statsPhone = document.querySelector('[data-anim="stats-phone-frame"]')
      const statsTopTrack = document.querySelector('[data-anim="stats-top-track"]')

      if (statsSection && (statsPhone || statsTopTrack)) {
        disposers.push(
          createSmoothedScrollTimeline({
            trigger: statsSection,
            start: 'top center',
            end: 'bottom bottom',
            buildTimeline: (statsTl) => {
              if (statsPhone) {
                statsTl.fromTo(
                  statsPhone,
                  { y: 0, yPercent: -40 },
                  { y: 0, yPercent: 0, duration: 0.7, ease: 'none' },
                  0
                )
              }
              if (statsTopTrack) {
                statsTl
                  .set(statsTopTrack, { x: 0, xPercent: -40 }, 0)
                  .to(statsTopTrack, { x: 0, xPercent: 0, duration: 0.3, ease: 'none' }, 0.7)
              }
              statsTl.to({}, { duration: 0.001 }, 0.999)
            },
          })
        )
      }

      return () => disposers.forEach((fn) => fn())
    })

    // Tablet 768px..991px
    mm.add('(min-width: 768px) and (max-width: 991px)', () => {
      const disposers = []

      if (hero && mover) {
        const s = { xPct: -20, yPx: -840, rx: 7, ry: 0.8, rz: -2.2, scale: 1, opacity: 1 }
        disposers.push(
          createSmoothedScrollTimeline({
            trigger: hero,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: () => applyMoverState(s),
            buildTimeline: (heroTl) => {
              heroTl.to(
                s,
                { xPct: 0, yPx: 100, rx: 0, ry: 0, rz: 0, duration: 0.65, ease: 'none' },
                0
              )
              heroTl.to(s, { scale: 0.9, duration: 0.7, ease: 'none' }, 0)
              heroTl.to({}, { duration: 0.001 }, 0.999)
              addHeroScreens(heroTl, 0.6, 0.77, 0.88)
            },
          })
        )
        disposers.push(clearMover)
      }

      if (howTrack && howStepsTrack) {
        disposers.push(
          createSmoothedScrollTimeline({
            trigger: howTrack,
            start: 'top top',
            end: 'bottom bottom',
            buildTimeline: (stepsTl) => {
              stepsTl
                .fromTo(
                  howStepsTrack,
                  { y: 0, yPercent: 0 },
                  { y: 0, yPercent: -85, duration: 0.9, ease: 'none' },
                  0
                )
                .to({}, { duration: 0.1 }, 0.9)
            },
          })
        )
      }

      return () => disposers.forEach((fn) => fn())
    })

    const addMobilePhoneTimelines = (disposers) => {
      if (hero && mover) {
        const s = { xPct: 0, yPx: -720, rx: 7, ry: 0, rz: 0, scale: 1, opacity: 1 }
        disposers.push(
          createSmoothedScrollTimeline({
            trigger: hero,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: () => applyMoverState(s),
            buildTimeline: (heroTl) => {
              heroTl
                .to(s, { yPx: -700, duration: 0.5, ease: 'none' }, 0)
                .to(s, { yPx: 50, duration: 0.03, ease: 'none' }, 0.51)
                .to(s, { yPx: 0, duration: 0.1014, ease: 'none' }, 0.5486)
                .to(s, { rx: 0, duration: 0.3245, ease: 'none' }, 0)
                .to(s, { scale: 1.5, duration: 0.2, ease: 'none' }, 0)
                .to(s, { scale: 1.2, duration: 0.05, ease: 'none' }, 0.2)
                .to(s, { scale: 1, duration: 0.05, ease: 'none' }, 0.25)
                .to(s, { opacity: 0, duration: 0.05, ease: 'none' }, 0.15)
                .to(s, { opacity: 1, duration: 0.05, ease: 'none' }, 0.55)
                .to({}, { duration: 0.001 }, 0.999)
              addHeroScreens(heroTl, 0.5, 0.78, 0.92)
            },
          })
        )
        disposers.push(clearMover)
      }

      if (howTrack && howStepsTrack) {
        disposers.push(
          createSmoothedScrollTimeline({
            trigger: howTrack,
            start: 'top top',
            end: 'bottom bottom',
            buildTimeline: (stepsTl) => {
              stepsTl
                .fromTo(
                  howStepsTrack,
                  { y: 0, yPercent: 0 },
                  { y: 0, yPercent: -70, duration: 0.9, ease: 'none' },
                  0
                )
                .to({}, { duration: 0.1 }, 0.9)
            },
          })
        )
      }
    }

    // Mobile Portrait <= 575px (live Kirki only runs mobile hero/steps at <= 575px)
    mm.add('(max-width: 575px)', () => {
      const disposers = []
      addMobilePhoneTimelines(disposers)
      return () => disposers.forEach((fn) => fn())
    })

    /* 2b. Testimonials Avatars Fan-Out Scrub */
    const avatarsWrap = document.querySelector('[data-anim="testimonials-avatars"]')
    if (avatarsWrap) {
      const avatarEntries = [
        [avatarsWrap.querySelector('.testimonials-avatar-sm-left'), { x: 78, scale: 1.2 }],
        [avatarsWrap.querySelector('.testimonials-avatar-lg-a'), { x: 28, scale: 0.6 }],
        [avatarsWrap.querySelector('.testimonials-avatar-lg-b'), { x: -28, scale: 0.6 }],
        [avatarsWrap.querySelector('.testimonials-avatar-sm-right'), { x: -78, scale: 1.4 }],
      ].filter(([el]) => Boolean(el))

      if (avatarEntries.length > 0) {
        cleanups.push(
          createSmoothedScrollTimeline({
            trigger: avatarsWrap,
            start: 'top 62%',
            end: 'top 22%',
            buildTimeline: (tl) => {
              avatarEntries.forEach(([el, from]) => {
                tl.fromTo(el, from, { x: 0, scale: 1, duration: 1, ease: 'none' }, 0)
              })
            },
          })
        )
      }
    }

    /* 3. Testimonials Floating Deco Icons (repeat: 1 -> once: true) */
    const stage = document.querySelector('[data-anim="testimonials-stage"]')
    if (stage) {
      const decos = [
        {
          el: stage.querySelector('.deco-emoji-top-left'),
          from: { opacity: 0, x: -50, y: 50, rotation: 12 },
          delay: 0.232,
        },
        {
          el: stage.querySelector('[data-anim="deco-quote"]'),
          from: { opacity: 0, x: 60, y: 30, rotation: 12 },
          delay: 0.533,
        },
        {
          el: stage.querySelector('[data-anim="deco-heart"]'),
          from: { opacity: 0, x: -40, y: -100, rotation: 12 },
          delay: 0.263,
        },
        {
          el: stage.querySelector('[data-anim="deco-surprised"]'),
          from: { opacity: 0, x: 50, y: -50, rotation: -12 },
          delay: 1.0,
        },
        {
          el: stage.querySelector('[data-anim="deco-thumb"]'),
          from: { opacity: 0, x: -50, y: 30, rotation: 12 },
          delay: 0.885,
        },
        {
          el: stage.querySelector('[data-anim="deco-nodes"]'),
          from: { opacity: 0, x: 50, y: -100, rotation: 12 },
          delay: 0.533,
        },
      ]

      decos.forEach(({ el, from }) => {
        if (el) gsap.set(el, from)
      })

      ScrollTrigger.create({
        trigger: stage,
        start: 'top bottom',
        once: true,
        onEnter: () => {
          decos.forEach(({ el, delay }) => {
            if (!el) return
            gsap.to(el, {
              opacity: 1,
              x: 0,
              y: 0,
              rotation: 0,
              duration: 0.98,
              delay,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          })
        },
      })
    }
  })

  let cancelled = false
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
  }
  const onLoadRefresh = () => {
    if (!cancelled) ScrollTrigger.refresh()
  }
  window.addEventListener('load', onLoadRefresh, { once: true })

  cleanups.push(() => {
    cancelled = true
    window.removeEventListener('load', onLoadRefresh)
    ctx.revert()
  })

  return () => {
    cleanups.forEach((fn) => fn())
  }
}

/**
 * Entrance and scroll-driven animations for the /features/ page:
 * - Hero copy rises 20px in 400ms; phone drops 100px in 800ms.
 * - Their opacity transitions finish independently in 300ms and 200ms.
 * - Three showcase phones rising from translateY(300px) -> 0 between viewport bottom and 50%
 */
export function initFeaturesAnimations() {
  const cleanups = []

  const ctx = gsap.context(() => {
    const entranceMedia = gsap.matchMedia()
    entranceMedia.add('(prefers-reduced-motion: no-preference)', () => {
      const copy = document.querySelector('[data-anim="features-hero-copy"]')
      const phone = document.querySelector('[data-anim="features-hero-phone"]')
      const entrance = gsap.timeline()

      // Match the reference's independent CSS transform and opacity eases.
      if (copy) {
        entrance
          .fromTo(copy, { y: 20 }, { y: 0, duration: 0.4, ease: cssEaseOut }, 0)
          .fromTo(copy, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: cssEase }, 0)
      }
      if (phone) {
        entrance
          .fromTo(phone, { y: -100 }, { y: 0, duration: 0.8, ease: cssEaseInOut }, 0)
          .fromTo(phone, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: cssEase }, 0)
      }
    })

    const showcaseAnchors = Array.from(
      document.querySelectorAll('[data-anim="features-showcase-anchor"]')
    )
    const disposers = []

    showcaseAnchors.forEach((anchor) => {
      const phone = anchor.querySelector('[data-anim="features-showcase-phone"]')
      if (!phone) return

      disposers.push(
        createSmoothedScrollTimeline({
          trigger: anchor,
          start: 'top bottom',
          end: 'bottom 50%',
          buildTimeline: (tl) => {
            tl.fromTo(phone, { y: 0 }, { y: -300, duration: 0.6, ease: 'none' }, 0)
            tl.to(phone, { y: -300, duration: 0.4, ease: 'none' }, 0.6)
          },
        })
      )
    })

    return () => {
      entranceMedia.revert()
      disposers.forEach((fn) => fn())
    }
  })

  let cancelled = false
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
  }
  const onLoadRefresh = () => {
    if (!cancelled) ScrollTrigger.refresh()
  }
  window.addEventListener('load', onLoadRefresh, { once: true })

  cleanups.push(() => {
    cancelled = true
    window.removeEventListener('load', onLoadRefresh)
    ctx.revert()
  })

  return () => {
    cleanups.forEach((fn) => fn())
  }
}

/**
 * Scroll-driven photo scale and continuous draggable partners ticker for /about/.
 */
export function initAboutAnimations() {
  const cleanups = []

  const ctx = gsap.context(() => {
    const heroPhoto = document.querySelector('[data-anim="about-hero-photo"]')
    if (heroPhoto) {
      gsap.fromTo(
        heroPhoto,
        { scale: 1.2 },
        {
          scale: 1,
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: heroPhoto,
            start: 'top bottom',
            once: true,
          },
        }
      )
    }
  })

  const viewport = document.querySelector('[data-anim="about-partners-marquee"]')
  const track = document.querySelector('[data-anim="about-partners-track"]')
  const canonical = document.querySelector('[data-anim="about-partners-canonical"]')
  const clones = Array.from(document.querySelectorAll('[data-anim="about-partners-clone"]'))

  if (viewport && track && canonical && clones.length > 0) {
    let loopWidth = canonical.getBoundingClientRect().width + 60
    const measureLoopWidth = () => {
      const w = canonical.getBoundingClientRect().width
      if (w > 0) loopWidth = w + 60
    }
    measureLoopWidth()

    const speed = 42
    let offset = 0
    let dragging = false
    let dragStartX = 0
    let dragStartOffset = 0
    let lastTs = 0
    let rafId = null

    const normalize = (val) => {
      if (loopWidth <= 0) return 0
      let next = val % loopWidth
      if (next > 0) next -= loopWidth
      return next
    }

    const tick = (ts) => {
      if (!lastTs) lastTs = ts
      const dt = Math.min(0.05, (ts - lastTs) / 1000)
      lastTs = ts

      if (!dragging) {
        offset = normalize(offset - speed * dt)
        track.style.transform = `translate3d(${offset}px, 0, 0)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const onPointerDown = (e) => {
      dragging = true
      dragStartX = e.clientX
      dragStartOffset = offset
      track.style.cursor = 'grabbing'
    }

    const onPointerMove = (e) => {
      if (!dragging) return
      offset = normalize(dragStartOffset + (e.clientX - dragStartX))
      track.style.transform = `translate3d(${offset}px, 0, 0)`
    }

    const stopDrag = () => {
      if (!dragging) return
      dragging = false
      track.style.cursor = 'grab'
    }

    const onResize = () => {
      measureLoopWidth()
    }

    rafId = window.requestAnimationFrame(tick)
    viewport.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', stopDrag)
    window.addEventListener('pointercancel', stopDrag)
    window.addEventListener('resize', onResize, { passive: true })

    cleanups.push(() => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      viewport.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', stopDrag)
      window.removeEventListener('pointercancel', stopDrag)
      window.removeEventListener('resize', onResize)
      track.style.transform = ''
    })
  }

  let cancelled = false
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
  }
  const onLoadRefresh = () => {
    if (!cancelled) ScrollTrigger.refresh()
  }
  window.addEventListener('load', onLoadRefresh, { once: true })

  cleanups.push(() => {
    cancelled = true
    window.removeEventListener('load', onLoadRefresh)
    ctx.revert()
  })

  return () => {
    cleanups.forEach((fn) => fn())
  }
}

/**
 * Shared footer reveal and floating store dock lift animation across all pages.
 */
export function initFooterAnimations() {
  const cleanups = []

  const ctx = gsap.context(() => {
    const footerTrigger = document.querySelector('[data-anim="footer-trigger"]')
    const footerDock = document.querySelector('[data-anim="footer-dock"]')
    const footerLogo = document.querySelector('[data-anim="footer-logo"]')
    const footerTitle = document.querySelector('[data-anim="footer-title"]')
    const footerLinks = document.querySelector('[data-anim="footer-links"]')
    const glowLeft = document.querySelector('[data-anim="footer-glow-left"]')
    const glowCenter = document.querySelector('[data-anim="footer-glow-center"]')
    const glowRight = document.querySelector('[data-anim="footer-glow-right"]')

    if (footerTrigger) {
      let isVisible = false

      const setInitialHidden = () => {
        if (footerLogo) gsap.set(footerLogo, { opacity: 0, scale: 0.4, force3D: true })
        if (footerTitle) gsap.set(footerTitle, { opacity: 0, y: 40, force3D: true })
        if (footerLinks) gsap.set(footerLinks, { opacity: 0, y: 40, force3D: true })
        if (glowLeft) {
          gsap.set(glowLeft, { opacity: 0, xPercent: -150, yPercent: -150, force3D: true })
        }
        if (glowCenter) {
          gsap.set(glowCenter, { opacity: 0, xPercent: 150, yPercent: -150, force3D: true })
        }
        if (glowRight) {
          gsap.set(glowRight, {
            opacity: 0,
            xPercent: 0,
            yPercent: getPinkHiddenYPercent(),
            force3D: true,
          })
        }
        if (footerDock) gsap.set(footerDock, { y: 0, force3D: true })
      }

      const playFooterShow = () => {
        if (isVisible) return
        isVisible = true

        if (footerLogo) {
          gsap.to(footerLogo, {
            scale: 1,
            duration: 0.5,
            delay: 0.2,
            ease: cssEaseInOut,
            force3D: true,
            overwrite: 'auto',
          })
          gsap.to(footerLogo, {
            opacity: 1,
            duration: 0.5,
            delay: 0.2,
            ease: cssEase,
            overwrite: false,
          })
        }
        if (footerTitle) {
          gsap.to(footerTitle, {
            y: 0,
            duration: 0.5,
            delay: 0.2,
            ease: cssEaseOut,
            force3D: true,
            overwrite: 'auto',
          })
          gsap.to(footerTitle, {
            opacity: 1,
            duration: 0.5,
            delay: 0.2,
            ease: cssEase,
            overwrite: false,
          })
        }
        if (footerLinks) {
          gsap.to(footerLinks, {
            y: 0,
            duration: 0.7,
            delay: 0.02,
            ease: cssEaseOut,
            force3D: true,
            overwrite: 'auto',
          })
          gsap.to(footerLinks, {
            opacity: 1,
            duration: 0.7,
            delay: 0.02,
            ease: cssEase,
            overwrite: false,
          })
        }
        ;[glowLeft, glowCenter, glowRight].forEach((blob) => {
          if (!blob) return
          gsap.to(blob, {
            xPercent: 0,
            yPercent: 0,
            duration: 0.6,
            delay: 0.1,
            ease: cssEase,
            force3D: true,
            overwrite: 'auto',
          })
          gsap.to(blob, {
            opacity: 1,
            duration: 0.55,
            delay: 0.15,
            ease: cssEase,
            overwrite: false,
          })
        })
        if (footerDock) {
          gsap.to(footerDock, {
            y: getDockLiftY(),
            duration: 0.4,
            delay: 0.1,
            ease: cssEaseOut,
            force3D: true,
            overwrite: 'auto',
          })
        }
      }

      const playFooterHide = () => {
        if (!isVisible) return
        isVisible = false

        if (footerLogo) {
          gsap.to(footerLogo, {
            scale: 0.4,
            duration: 0.5,
            ease: cssEaseInOut,
            force3D: true,
            overwrite: 'auto',
          })
          gsap.to(footerLogo, {
            opacity: 0,
            duration: 0.5,
            ease: cssEase,
            overwrite: false,
          })
        }
        if (footerTitle) {
          gsap.to(footerTitle, {
            y: 40,
            duration: 0.5,
            ease: cssEaseOut,
            force3D: true,
            overwrite: 'auto',
          })
          gsap.to(footerTitle, {
            opacity: 0,
            duration: 0.5,
            ease: cssEase,
            overwrite: false,
          })
        }
        if (footerLinks) {
          gsap.to(footerLinks, {
            y: 40,
            duration: 0.5,
            ease: cssEaseOut,
            force3D: true,
            overwrite: 'auto',
          })
          gsap.to(footerLinks, {
            opacity: 0,
            duration: 0.5,
            ease: cssEase,
            overwrite: false,
          })
        }
        if (glowLeft) {
          gsap.to(glowLeft, {
            xPercent: -150,
            yPercent: -150,
            opacity: 0,
            duration: 0.5,
            ease: cssEase,
            force3D: true,
            overwrite: 'auto',
          })
        }
        if (glowCenter) {
          gsap.to(glowCenter, {
            xPercent: 150,
            yPercent: -150,
            opacity: 0,
            duration: 0.5,
            ease: cssEase,
            force3D: true,
            overwrite: 'auto',
          })
        }
        if (glowRight) {
          gsap.to(glowRight, {
            xPercent: 0,
            yPercent: getPinkHiddenYPercent(),
            opacity: 0,
            duration: 0.5,
            ease: cssEase,
            force3D: true,
            overwrite: 'auto',
          })
        }
        if (footerDock) {
          gsap.to(footerDock, {
            y: 0,
            duration: 0.5,
            ease: cssEaseOut,
            force3D: true,
            overwrite: 'auto',
          })
        }
      }

      setInitialHidden()

      const syncFooterViewport = () => {
        const rect = footerTrigger.getBoundingClientRect()
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          playFooterShow()
        } else if (rect.top > window.innerHeight) {
          playFooterHide()
        }
      }

      if (typeof IntersectionObserver !== 'undefined') {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                playFooterShow()
              } else if (entry.boundingClientRect.top > 0) {
                playFooterHide()
              }
            })
          },
          { root: null, threshold: 0 }
        )
        observer.observe(footerTrigger)
        cleanups.push(() => observer.disconnect())
      }

      syncFooterViewport()
      window.addEventListener('scroll', syncFooterViewport, { passive: true })
      cleanups.push(() => window.removeEventListener('scroll', syncFooterViewport))

      const onResizeDock = () => {
        if (isVisible && footerDock) {
          gsap.set(footerDock, { y: getDockLiftY(), force3D: true })
        }
        syncFooterViewport()
      }
      window.addEventListener('resize', onResizeDock, { passive: true })
      cleanups.push(() => window.removeEventListener('resize', onResizeDock))
    }
  })

  cleanups.push(() => {
    ctx.revert()
  })

  return () => {
    cleanups.forEach((fn) => fn())
  }
}
