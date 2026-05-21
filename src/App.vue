<script setup>
import { ref } from 'vue'

const name = ref('mahmoud')

function shout(text) {
  return text.toUpperCase() + '!'
}
</script>

<template>
  <p>{{ shout(name) }}</p>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 24px;
  font-weight: 700;
  color: #42b883;
  margin: 0;
}
</style>
