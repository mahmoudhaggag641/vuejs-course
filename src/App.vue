<script setup>
import { ref } from 'vue'

const counter = ref(0)
const mountedAt = ref(new Date().toLocaleTimeString())
const now = ref(new Date().toLocaleTimeString())

function tick() {
  counter.value++
  now.value = new Date().toLocaleTimeString()
}
</script>

<template>
  <p>Counter: {{ counter }}</p>
  <p>Now: {{ now }}</p>
  <p v-once>Mounted at: {{ mountedAt }}</p>
  <button @click="tick">tick</button>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 18px;
  margin: 0 0 6px;
}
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
  margin-top: 8px;
}
</style>
