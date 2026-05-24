<script setup>
import { ref } from 'vue'

const email = ref('')
const submitted = ref('')

function save() {
  submitted.value = email.value
  email.value = ''
}
</script>

<template>
  <form @submit.prevent="save">
    <input v-model="email" @keyup.enter="save" placeholder="email" />
    <button type="submit">Save</button>
  </form>

  <p v-if="submitted">last saved: {{ submitted }}</p>
</template>

<style scoped>
form {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
input {
  padding: 8px 12px;
  font-size: 14px;
  font-family: monospace;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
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
}
p {
  font-family: monospace;
  color: #42b883;
}
</style>
