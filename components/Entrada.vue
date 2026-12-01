<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'
import { gsap } from 'gsap'
import { reduzirMovimento } from '../composables/useTema'

// Faz os itens entrarem em sequência sempre que o slide aparece.
// efeito "subir": aparece subindo; efeito "escala": cresce com um leve quique (Scale Reveal do Kalixto Creative Lab).
const props = withDefaults(defineProps<{ atraso?: number; efeito?: 'subir' | 'escala' }>(), { atraso: 0, efeito: 'subir' })
const raiz = ref<HTMLElement>()

function animar() {
  if (reduzirMovimento() || !raiz.value) return
  // se houver um único bloco (ex.: uma grade), anima os itens de dentro dele
  let itens = Array.from(raiz.value.children)
  if (itens.length === 1 && itens[0].children.length > 1) itens = Array.from(itens[0].children)
  const inicio = props.efeito === 'escala' ? { scale: 0.6, opacity: 0 } : { y: 20, opacity: 0 }
  const fim = props.efeito === 'escala'
    ? { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' }
    : { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
  gsap.fromTo(itens, inicio, { ...fim, delay: props.atraso, stagger: 0.12 })
}

onMounted(animar)
onSlideEnter(animar)
</script>

<template>
  <div ref="raiz"><slot /></div>
</template>
