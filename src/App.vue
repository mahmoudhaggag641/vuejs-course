<script setup>
import { ref } from 'vue'

const user = ref(null)

const breakIt = () => {
  console.log('Name is:', user.value.name)
}
</script>

<template>
  <button @click="breakIt">
    Break it 💥
  </button>
</template>

<style scoped>
button {
  padding: 14px 28px;
  font-size: 18px;
  background: #ff7b72;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
