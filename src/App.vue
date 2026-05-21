<script setup>
import { ref } from 'vue'

const ok = ref(true)
const msg = ref('hello')
</script>

<template>
  <p>{{ ok ? msg : 'none' }}</p>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 22px;
  color: #42b883;
  margin: 0;
}
</style>
