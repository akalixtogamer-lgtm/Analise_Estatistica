<!-- Text Reveal (Kalixto Creative Lab): cada letra sobe e aparece, uma depois da outra -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'

const props = defineProps<{ texto: string }>()
const palavras = computed(() => {
  let i = 0
  return props.texto.split(' ').map(p => [...p].map(letra => ({ letra, i: i++ })))
})
const ativo = ref(false)

function tocar() {
  ativo.value = false
  requestAnimationFrame(() => requestAnimationFrame(() => { ativo.value = true }))
}
onMounted(tocar)
onSlideEnter(tocar)
</script>

<template>
  <span class="revelado" :class="{ ativo }" :aria-label="texto">
    <span v-for="(palavra, w) in palavras" :key="w" class="palavra" aria-hidden="true">
      <span v-for="l in palavra" :key="l.i" class="letra" :style="{ '--i': l.i }">{{ l.letra }}</span>
    </span>
  </span>
</template>

<style scoped>
.palavra { display: inline-block; white-space: nowrap; margin-right: .25em; }
.palavra:last-child { margin-right: 0; }
.letra {
  display: inline-block;
  opacity: 0;
  transform: translateY(.6em);
}
.ativo .letra {
  opacity: 1;
  transform: none;
  transition: opacity .5s ease, transform .6s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--i) * 28ms);
}
@media (prefers-reduced-motion: reduce) {
  .letra { opacity: 1; transform: none; }
}
</style>
