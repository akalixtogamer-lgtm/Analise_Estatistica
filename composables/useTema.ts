import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Paleta Kalixto (tokens do Kalixto Creative Lab) usada nos gráficos. */
export interface Tema {
  escuro: boolean
  texto: string
  suave: string
  grade: string
  magenta: string
  roxo: string
  ciano: string
  azul: string
  verde: string
  ambar: string
}

export function montarTema(escuro: boolean): Tema {
  return escuro
    ? { escuro, texto: '#f5f3ff', suave: '#9089b3', grade: 'rgba(245,243,255,0.10)', magenta: '#ff2bd6', roxo: '#8b5cf6', ciano: '#22e3ff', azul: '#2f7bff', verde: '#2ee59d', ambar: '#ffb547' }
    : { escuro, texto: '#231640', suave: '#5f5183', grade: 'rgba(35,22,64,0.12)', magenta: '#c81a8c', roxo: '#7c4ddb', ciano: '#1059c9', azul: '#2563eb', verde: '#0b7a51', ambar: '#8f5100' }
}

/** Acompanha a classe `dark` do <html> (o Slidev alterna com a tecla "d"). */
export function useTema() {
  const escuro = ref(true)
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
