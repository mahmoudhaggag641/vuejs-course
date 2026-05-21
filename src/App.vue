<script setup>
import { ref } from 'vue'

const name = ref('vue')
</script>

<template>
  <p>{{ name }}</p>
  <p>{{ name.toUpperCase() }}</p>
  <p>length = {{ name.length }}</p>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 18px;
  margin: 0 0 8px;
}
</style>
