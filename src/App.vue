<script setup>
import { ref } from 'vue'

const message = ref('Hello Vue!')
const count = ref(0)
</script>

<template>
  <h1>{{ message }}</h1>
  <p>Clicked {{ count }} times</p>

  <button @click="count++">+1</button>
</template>

<style scoped>
h1 {
  font-family: monospace;
  margin: 0 0 16px;
}
p {
  font-family: monospace;
  font-size: 18px;
  margin: 0 0 16px;
}
button {
  padding: 10px 22px;
  font-size: 16px;
  font-weight: 600;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
