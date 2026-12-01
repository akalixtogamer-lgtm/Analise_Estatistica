<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { reduzirMovimento } from '../composables/useTema'

// Faz os filhos diretos entrarem em sequência (fade + subida suave).
const props = withDefaults(defineProps<{ atraso?: number }>(), { atraso: 0 })
const raiz = ref<HTMLElement>()

onMounted(() => {
  if (reduzirMovimento() || !raiz.value) return
  gsap.from(raiz.value.children, { y: 20, opacity: 0, duration: 0.6, delay: props.atraso, stagger: 0.18, ease: 'power3.out' })
})
</script>

<template>
  <div ref="raiz"><slot /></div>
</template>
