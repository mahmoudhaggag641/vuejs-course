<script setup>
import { ref } from 'vue'

const fruits = ref(['apple', 'banana'])

function addOne() {
  fruits.value.push('cherry')
}

function keepLong() {
  fruits.value = fruits.value.filter((f) => f.length > 5)
}
</script>

<template>
  <div class="actions">
    <button @click="addOne">add (mutating)</button>
    <button @click="keepLong">keep long names (replace)</button>
  </div>

  <ul>
    <li v-for="f in fruits" :key="f">{{ f }}</li>
  </ul>
</template>

<style scoped>
.actions {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
button {
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  font-family: monospace;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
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
