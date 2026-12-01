<!-- Typewriter (Kalixto Creative Lab): o texto é digitado letra por letra com cursor piscando -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'
import { reduzirMovimento } from '../composables/useTema'

const props = withDefaults(defineProps<{ texto: string; velocidade?: number }>(), { velocidade: 70 })
const digitado = ref('')
let temporizador = 0

function digitar() {
  clearTimeout(temporizador)
  if (reduzirMovimento()) { digitado.value = props.texto; return }
  let n = 0
  digitado.value = ''
  const passo = () => {
    digitado.value = props.texto.slice(0, ++n)
    if (n < props.texto.length) temporizador = window.setTimeout(passo, props.velocidade)
  }
  temporizador = window.setTimeout(passo, 400)
}
onMounted(digitar)
onSlideEnter(digitar)
onBeforeUnmount(() => clearTimeout(temporizador))
</script>

<template>
  <span class="maquina" :aria-label="texto"><span aria-hidden="true">{{ digitado }}</span><i class="cursor" aria-hidden="true" /></span>
</template>

<style scoped>
.cursor {
  display: inline-block;
  width: .5em;
  height: 1em;
  margin-left: 3px;
  vertical-align: -0.12em;
  background: var(--cor-destaque);
  animation: piscar 1s steps(1) infinite;
}
@keyframes piscar { 50% { opacity: 0; } }
</style>
