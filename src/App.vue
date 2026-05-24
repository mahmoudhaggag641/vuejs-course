<script setup>
import { ref } from 'vue'

const selected = ref('')
const selectedMany = ref([])
</script>

<template>
  <h3>Single select</h3>
  <select v-model="selected">
    <option disabled value="">Please select one</option>
    <option>A</option>
    <option>B</option>
    <option>C</option>
  </select>
  <p>Selected: {{ selected }}</p>

  <h3>Multi-select</h3>
  <select v-model="selectedMany" multiple>
    <option>A</option>
    <option>B</option>
    <option>C</option>
  </select>
  <p>Selected: {{ selectedMany }}</p>
</template>

<style scoped>
h3 {
  font-family: monospace;
  margin: 16px 0 8px;
  color: #42b883;
}
select {
  font-family: monospace;
  padding: 6px 10px;
  margin-bottom: 6px;
}
p {
  font-family: monospace;
  color: #42b883;
  margin: 0;
}
</style>
