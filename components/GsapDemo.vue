<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const box = ref<HTMLElement>()
onMounted(() => {
  gsap.fromTo(box.value!, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out' })
})
</script>

<template>
  <div ref="box" style="padding: 1.5rem; border-radius: 12px; background: #2563eb; color: white; width: fit-content">
    GSAP funcionando!
  </div>
</template>
