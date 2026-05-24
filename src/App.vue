<script setup>
import { ref } from 'vue'

const message = ref('')
const age = ref(0)
const username = ref('')
</script>

<template>
  <h3>.lazy — syncs on change, not input</h3>
  <input v-model.lazy="message" />
  <p>Synced: {{ message }}</p>

  <h3>.number — cast to number</h3>
  <input type="number" v-model.number="age" />
  <p>typeof age = {{ typeof age }}</p>

  <h3>.trim — strip whitespace</h3>
  <input v-model.trim="username" />
  <p>length = {{ username.length }}</p>
</template>

<style scoped>
h3 {
  font-family: monospace;
  margin: 16px 0 8px;
  color: #42b883;
}
input {
  padding: 8px 12px;
  font-family: monospace;
  font-size: 14px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  width: 220px;
}
p {
  font-family: monospace;
  color: #42b883;
  margin: 4px 0 0;
}
</style>
