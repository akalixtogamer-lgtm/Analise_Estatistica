<script setup lang="ts">
// Spotlight Card + Card Tilt (Kalixto Creative Lab): o brilho segue o mouse e o cartão inclina de leve.
import { ref } from 'vue'
import { reduzirMovimento } from '../composables/useTema'

withDefaults(defineProps<{ cor?: 'magenta' | 'ciano' | 'roxo' | 'verde' }>(), { cor: 'roxo' })
const cartao = ref<HTMLElement>()

function mover(e: PointerEvent) {
  const el = cartao.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
  if (!reduzirMovimento()) el.style.transform = `perspective(700px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg)`
}

function sair() {
  if (cartao.value) cartao.value.style.transform = ''
}
</script>

<template>
  <div ref="cartao" class="kx-cartao" :class="`cor-${cor}`" @pointermove="mover" @pointerleave="sair">
    <slot />
  </div>
</template>

<style scoped>
.kx-cartao {
  --mx: 50%;
  --my: 0%;
  --brilho: var(--kx-roxo);
  position: relative;
  padding: 1rem 1.15rem;
  border-radius: 16px;
  border: 1px solid var(--kx-borda);
  background:
    radial-gradient(240px circle at var(--mx) var(--my), color-mix(in srgb, var(--brilho) 26%, transparent), transparent 70%),
    var(--kx-vidro);
  backdrop-filter: blur(10px);
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
  height: 100%;
}
.kx-cartao:hover { border-color: var(--brilho); box-shadow: 0 0 24px color-mix(in srgb, var(--brilho) 35%, transparent); }
.cor-magenta { --brilho: var(--kx-magenta); }
.cor-ciano { --brilho: var(--kx-ciano); }
.cor-roxo { --brilho: var(--kx-roxo); }
.cor-verde { --brilho: var(--kx-verde); }
.kx-cartao :deep(strong) { color: var(--brilho); }
</style>
