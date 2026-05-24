<script setup>
import { ref } from 'vue'

const event = ref('click')

function handle() {
  console.log('fired!')
}
</script>

<template>
  <button @[event]="handle">action</button>
</template>

<style scoped>
button {
  padding: 10px 22px;
  font-size: 16px;
  font-weight: 600;
  font-family: monospace;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
