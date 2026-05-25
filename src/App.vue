<script setup>
import { ref } from 'vue'

const name = ref('Mahmoud')
</script>

<template>
  <p>Hello, {{ name }}!</p>
  <p v-text="name">Hello, !</p>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 20px;
  margin: 0 0 8px;
}
</style>
