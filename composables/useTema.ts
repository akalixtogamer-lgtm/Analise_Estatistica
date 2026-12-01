import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Cores dos gráficos (Scientific Editorial + Data Intelligence), no tema claro e no escuro. */
export interface Tema {
  escuro: boolean
  texto: string
  suave: string
  grade: string
  superficie: string
  // linguagem cromática dos dados
  alta: string
  moderada: string
  baixa: string
  positiva: string
  negativa: string
  neutra: string
  // apoio
  azul: string
  turquesa: string
  roxo: string
  ciano: string
}

export function montarTema(escuro: boolean): Tema {
  return escuro
    ? {
        escuro, texto: '#F1F5F9', suave: '#A3B3C7', grade: 'rgba(163,179,199,0.16)', superficie: '#1B293B',
        alta: '#2DD4BF', moderada: '#FBBF24', baixa: '#94A3B8',
        positiva: '#60A5FA', negativa: '#F87171', neutra: '#94A3B8',
        azul: '#60A5FA', turquesa: '#2DD4BF', roxo: '#A78BFA', ciano: '#22D3EE',
      }
    : {
        escuro, texto: '#16324F', suave: '#64748B', grade: 'rgba(22,50,79,0.10)', superficie: '#FFFFFF',
        alta: '#0D9488', moderada: '#D97706', baixa: '#64748B',
        positiva: '#2563EB', negativa: '#DC6B65', neutra: '#64748B',
        azul: '#2563EB', turquesa: '#0D9488', roxo: '#7C3AED', ciano: '#0891B2',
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
