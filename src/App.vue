<script setup>
import { ref } from 'vue'

const visible = ref(true)
</script>

<template>
  <button @click="visible = !visible">toggle ({{ visible }})</button>

  <p v-if="visible">v-if me</p>
  <p v-show="visible">v-show me</p>
</template>

<style scoped>
button {
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 600;
  font-family: monospace;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 16px;
}
p {
  font-family: monospace;
  font-size: 18px;
  margin: 4px 0;
}
</style>
