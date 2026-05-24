<script setup>
import { ref } from 'vue'

const toggle = ref('no')

const selectedFruit = ref(null)
const fruits = [
  { name: 'apple', stock: 5 },
  { name: 'banana', stock: 12 },
  { name: 'cherry', stock: 0 },
]
</script>

<template>
  <h3>true-value / false-value</h3>
  <input type="checkbox" v-model="toggle" true-value="yes" false-value="no" />
  <p>toggle = "{{ toggle }}"</p>

  <h3>v-bind on option value</h3>
  <select v-model="selectedFruit">
    <option disabled :value="null">Pick a fruit</option>
    <option v-for="f in fruits" :key="f.name" :value="f">{{ f.name }}</option>
  </select>
  <p>selectedFruit = {{ selectedFruit }}</p>
</template>

<style scoped>
h3 {
  font-family: monospace;
  margin: 16px 0 8px;
  color: #42b883;
}
input[type="checkbox"] {
  margin-right: 4px;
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
