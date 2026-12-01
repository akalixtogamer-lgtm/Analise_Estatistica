<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'
import { gsap } from 'gsap'
import { reduzirMovimento } from '../composables/useTema'

const props = withDefaults(defineProps<{
  valor: number
  casas?: number
  rotulo: string
  detalhe?: string
  atraso?: number
  cor?: 'magenta' | 'ciano' | 'roxo' | 'verde'
  halo?: boolean
}>(), { casas: 0, atraso: 0, cor: 'ciano', halo: false })

const cartao = ref<HTMLElement>()
const texto = ref('0')
const formatar = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: props.casas, maximumFractionDigits: props.casas })

function animar() {
  if (reduzirMovimento() || !cartao.value) {
    texto.value = formatar(props.valor)
    return
  }
  gsap.fromTo(cartao.value, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: props.atraso, ease: 'power3.out' })
  const alvo = { v: 0 }
  gsap.to(alvo, {
    v: props.valor, duration: 1.4, delay: props.atraso, ease: 'power2.out',
    onUpdate: () => { texto.value = formatar(alvo.v) },
    onComplete: () => { texto.value = formatar(props.valor) },
  })
}

onMounted(animar)
onSlideEnter(animar)
</script>

<template>
  <CartaoHolofote :cor="cor">
    <div ref="cartao" class="numero-animado">
      <div class="numero" :class="`cor-${cor}`">
        <span v-if="halo" class="halo" aria-hidden="true"><i /><i /><i /></span>
        {{ texto }}
      </div>
      <div class="rotulo">{{ rotulo }}</div>
      <div v-if="detalhe" class="detalhe">{{ detalhe }}</div>
    </div>
  </CartaoHolofote>
</template>

<style scoped>
.numero-animado { text-align: center; }
.numero { font-family: var(--kx-font-display); font-size: 2.7rem; font-weight: 700; line-height: 1.1; font-variant-numeric: tabular-nums; position: relative; }
/* Ripple Halo (Kalixto Creative Lab): anéis que se espalham atrás do número */
.halo { position: absolute; left: 50%; top: 50%; width: 3.2rem; aspect-ratio: 1; translate: -50% -50%; pointer-events: none; z-index: -1; }
.halo i { position: absolute; inset: 0; border-radius: 50%; border: 2px solid currentColor; opacity: 0; animation: onda 3s ease-out infinite; }
.halo i:nth-child(2) { animation-delay: 1s; }
.halo i:nth-child(3) { animation-delay: 2s; }
@keyframes onda { from { transform: scale(.6); opacity: .5; } to { transform: scale(2.6); opacity: 0; } }
.cor-ciano { color: var(--kx-ciano); }
.cor-magenta { color: var(--kx-magenta); }
.cor-roxo { color: var(--kx-roxo); }
.cor-verde { color: var(--kx-verde); }
.rotulo { font-weight: 600; margin-top: .25rem; }
.detalhe { font-size: .8rem; color: var(--kx-text-muted); margin-top: .25rem; }
</style>
