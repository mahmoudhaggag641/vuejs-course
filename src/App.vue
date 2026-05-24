<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, message: 'first' },
  { id: 2, message: 'second' },
  { id: 3, message: 'third' },
])
</script>

<template>
  <ul>
    <li v-for="({ message }, index) in items" :key="message">
      {{ index }} — {{ message }}
    </li>
  </ul>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
  font-family: monospace;
  font-size: 18px;
}
li {
  padding: 6px 12px;
  background: #f3f4f6;
  border-radius: 6px;
  margin-bottom: 6px;
}
</style>
