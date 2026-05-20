<script setup>
import { ref } from 'vue'

const isLoading = ref(false)

function save() {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
  }, 3000)
}
</script>

<template>
  <button :disabled="isLoading" @click="save">
    {{ isLoading ? 'Loading...' : 'Save' }}
  </button>
</template>

<style scoped>
button {
  padding: 12px 28px;
  font-size: 16px;
  font-weight: 600;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
button:disabled {
  background: #cbd5e1;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
