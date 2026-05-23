import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register the ScrollTrigger plugin explicitly
gsap.registerPlugin(ScrollTrigger)

export function useAnimations() {
  // 1. Hero headline stagger (called in HeroBanner.vue onMounted)
  function animateHero(wordsEl: HTMLElement[] | Element[]) {
    if (wordsEl.length === 0) return
    gsap.from(wordsEl, {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
      delay: 0.3
    })
  }

  // 2. Product grid scroll-triggered stagger (called in HomeView.vue)
  function animateProductGrid(cards: HTMLElement[] | Element[]) {
    if (cards.length === 0) return
    gsap.from(cards, {
      scrollTrigger: {
        trigger: cards[0],
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power2.out'
    })
  }

  // 3. Product detail panel slide-in (called in ProductDetailView.vue onMounted)
  function animateDetailPanel(el: HTMLElement | Element) {
    if (!el) return
    gsap.from(el, {
      x: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    })
  }

  return {
    animateHero,
    animateProductGrid,
    animateDetailPanel
  }
}
