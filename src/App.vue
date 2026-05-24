<script setup>
import { ref } from 'vue'

const message = ref('')
const bio = ref('')
</script>

<template>
  <input v-model="message" placeholder="type a message" />
  <p>Synced: {{ message }}</p>

  <textarea v-model="bio" placeholder="tell me about yourself" />
  <pre>{{ bio }}</pre>
</template>

<style scoped>
input, textarea {
  display: block;
  padding: 8px 12px;
  font-family: monospace;
  font-size: 14px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  margin-bottom: 6px;
  width: 280px;
}
textarea {
  height: 80px;
  resize: vertical;
}
p, pre {
  font-family: monospace;
  margin: 0 0 16px;
  color: #42b883;
}
</style>
