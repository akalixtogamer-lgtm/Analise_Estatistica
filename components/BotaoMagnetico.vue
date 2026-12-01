<!-- Magnetic Button (Kalixto Creative Lab): o botão é "puxado" pelo mouse quando ele chega perto -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { reduzirMovimento } from '../composables/useTema'

const FORCA = 0.3 // quanto da distância o botão anda
const ALCANCE = 50 // px além da borda
const botao = ref<HTMLButtonElement>()
const deslocamento = ref('')
const atraindo = ref(false)
let quadro = 0

function mover(e: PointerEvent) {
  if (reduzirMovimento() || e.pointerType !== 'mouse' || !botao.value) return
  cancelAnimationFrame(quadro)
  quadro = requestAnimationFrame(() => {
    const r = botao.value!.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    if (Math.hypot(dx, dy) < ALCANCE + Math.max(r.width, r.height) / 2) {
      atraindo.value = true
      deslocamento.value = `translate(${dx * FORCA}px, ${dy * FORCA}px)`
    } else {
      atraindo.value = false
      deslocamento.value = ''
    }
  })
}
onMounted(() => window.addEventListener('pointermove', mover))
onBeforeUnmount(() => { window.removeEventListener('pointermove', mover); cancelAnimationFrame(quadro) })
</script>

<template>
  <button ref="botao" type="button" class="magnetico" :class="{ atraindo }" :style="{ transform: deslocamento }"><slot /></button>
</template>

<style scoped>
.magnetico { transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow .2s, border-color .2s; }
.magnetico.atraindo { transition-duration: 120ms; }
</style>
