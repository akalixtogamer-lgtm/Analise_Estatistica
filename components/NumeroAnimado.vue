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
}>(), { casas: 0, atraso: 0, cor: 'ciano' })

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
      <div class="numero" :class="`cor-${cor}`">{{ texto }}</div>
      <div class="rotulo">{{ rotulo }}</div>
      <div v-if="detalhe" class="detalhe">{{ detalhe }}</div>
    </div>
  </CartaoHolofote>
</template>

<style scoped>
.numero-animado { text-align: center; }
.numero { font-family: var(--kx-font-display); font-size: 2.7rem; font-weight: 700; line-height: 1.1; font-variant-numeric: tabular-nums; text-shadow: 0 0 18px currentColor; }
.cor-ciano { color: var(--kx-ciano); }
.cor-magenta { color: var(--kx-magenta); }
.cor-roxo { color: var(--kx-roxo); }
.cor-verde { color: var(--kx-verde); }
.rotulo { font-weight: 600; margin-top: .25rem; color: var(--kx-text); }
.detalhe { font-size: .8rem; color: var(--kx-text-muted); margin-top: .25rem; }
</style>
