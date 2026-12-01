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
  padding: 16px 20px;
  border-radius: 16px;
  border: 1px solid var(--kx-borda);
  background:
    radial-gradient(240px circle at var(--mx) var(--my), color-mix(in srgb, var(--brilho) 10%, transparent), transparent 70%),
    var(--cor-superficie);
  box-shadow: 0 1px 2px rgba(15, 23, 42, .04), 0 8px 24px rgba(15, 23, 42, .04);
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
  height: 100%;
}
.kx-cartao::before { content: ''; position: absolute; left: 0; top: 16px; bottom: 16px; width: 3px; border-radius: 0 3px 3px 0; background: var(--brilho); }
.kx-cartao:hover { border-color: color-mix(in srgb, var(--brilho) 55%, var(--cor-borda)); box-shadow: 0 12px 32px rgba(15, 23, 42, .08); }
.cor-magenta { --brilho: var(--kx-magenta); }
.cor-ciano { --brilho: var(--kx-ciano); }
.cor-roxo { --brilho: var(--kx-roxo); }
.cor-verde { --brilho: var(--kx-verde); }
.kx-cartao :deep(strong) { color: var(--brilho); }
</style>
