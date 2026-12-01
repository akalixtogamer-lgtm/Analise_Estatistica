<script setup lang="ts">
// Text Scramble (Kalixto Creative Lab): as letras "embaralham" até formar o texto.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'
import { reduzirMovimento } from '../composables/useTema'

const props = withDefaults(defineProps<{ texto: string, duracao?: number }>(), { duracao: 1200 })
const alvo = ref<HTMLElement>()
const caracteres = '!<>-_/[]{}=+*^?#01'
let quadro = 0

function embaralhar() {
  const el = alvo.value
  if (!el) return
  if (reduzirMovimento()) {
    el.textContent = props.texto
    return
  }
  cancelAnimationFrame(quadro)
  const inicio = performance.now()
  const passo = (agora: number) => {
    const p = Math.min(1, (agora - inicio) / props.duracao)
    let saida = ''
    for (let i = 0; i < props.texto.length; i++) {
      const certo = props.texto[i] === ' ' || i < p * props.texto.length
      saida += certo ? props.texto[i] : caracteres[Math.floor(Math.random() * caracteres.length)]
    }
    el.textContent = saida
    if (p < 1) quadro = requestAnimationFrame(passo)
  }
  quadro = requestAnimationFrame(passo)
}

onMounted(embaralhar)
onSlideEnter(embaralhar)
onBeforeUnmount(() => cancelAnimationFrame(quadro))
</script>

<template>
  <span class="kx-scramble">
    <span class="sr-only">{{ texto }}</span>
    <span ref="alvo" aria-hidden="true">{{ texto }}</span>
  </span>
</template>

<style scoped>
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>
