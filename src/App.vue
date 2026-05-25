<script setup>
import { ref } from 'vue'

const msg = ref('hello')
</script>

<template>
  <p>{{ msg }}</p>
  <p v-pre>{{ msg }}</p>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 20px;
  margin: 0 0 8px;
}
</style>
