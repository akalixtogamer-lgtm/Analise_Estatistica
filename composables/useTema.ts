import { onBeforeUnmount, onMounted, ref } from 'vue'

export interface Tema {
  escuro: boolean
  texto: string
  grade: string
  azul: string
  laranja: string
  verde: string
  cinza: string
}

export function montarTema(escuro: boolean): Tema {
  return {
    escuro,
    texto: escuro ? '#e5e7eb' : '#1f2937',
    grade: escuro ? 'rgba(229,231,235,0.15)' : 'rgba(31,41,55,0.12)',
    azul: escuro ? '#60a5fa' : '#2563eb',
    laranja: escuro ? '#fbbf24' : '#d97706',
    verde: escuro ? '#34d399' : '#059669',
    cinza: escuro ? '#9ca3af' : '#6b7280',
  }
}

/** Acompanha a classe `dark` do <html> (o Slidev alterna com a tecla "d"). */
export function useTema() {
  const escuro = ref(false)
  let observador: MutationObserver | undefined

  onMounted(() => {
    const raiz = document.documentElement
    escuro.value = raiz.classList.contains('dark')
    observador = new MutationObserver(() => {
      escuro.value = raiz.classList.contains('dark')
    })
    observador.observe(raiz, { attributes: true, attributeFilter: ['class'] })
  })
  onBeforeUnmount(() => observador?.disconnect())

  return { escuro }
}

export function reduzirMovimento(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
