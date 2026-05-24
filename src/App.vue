<script setup>
import { ref } from 'vue'

const type = ref('A')
</script>

<template>
  <select v-model="type">
    <option>A</option>
    <option>B</option>
    <option>C</option>
    <option>D</option>
  </select>

  <p v-if="type === 'A'">Type is A</p>
  <p v-else-if="type === 'B'">Type is B</p>
  <p v-else-if="type === 'C'">Type is C</p>
  <p v-else>Something else</p>
</template>

<style scoped>
select {
  padding: 6px 10px;
  font-family: monospace;
  font-size: 14px;
  margin-bottom: 16px;
}
p {
  font-family: monospace;
  font-size: 18px;
  color: #42b883;
  margin: 0;
}
</style>
