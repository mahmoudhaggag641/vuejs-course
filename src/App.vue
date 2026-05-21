<script setup>
import { ref } from 'vue'

const price = ref(49.5)
</script>

<template>
  <p>{{ $money(price) }}</p>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 28px;
  font-weight: 700;
  color: #42b883;
  margin: 0;
}
</style>
