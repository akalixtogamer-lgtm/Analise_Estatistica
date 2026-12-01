<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'
import { gsap } from 'gsap'
import { reduzirMovimento } from '../composables/useTema'

// Faz os filhos diretos entrarem em sequência (fade + subida suave) sempre que o slide aparece.
const props = withDefaults(defineProps<{ atraso?: number }>(), { atraso: 0 })
const raiz = ref<HTMLElement>()

function animar() {
  if (reduzirMovimento() || !raiz.value) return
  gsap.fromTo(raiz.value.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: props.atraso, stagger: 0.15, ease: 'power3.out' })
}

onMounted(animar)
onSlideEnter(animar)
</script>

<template>
  <div ref="raiz"><slot /></div>
</template>
