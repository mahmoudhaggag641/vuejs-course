<script setup>
import { reactive } from 'vue'

const user = reactive({
  name: 'Mahmoud',
  role: 'instructor',
  city: 'Cairo',
})

const groups = [
  { name: 'fruits', items: ['apple', 'banana'] },
  { name: 'colors', items: ['red', 'green'] },
]
</script>

<template>
  <h3>Object</h3>
  <ul>
    <li v-for="(value, key) in user" :key="key">
      {{ key }}: {{ value }}
    </li>
  </ul>

  <h3>Range</h3>
  <span v-for="n in 5" :key="n">⭐</span>

  <h3>Nested</h3>
  <div v-for="group in groups" :key="group.name">
    <strong>{{ group.name }}</strong>
    <ul>
      <li v-for="item in group.items" :key="item">{{ item }}</li>
    </ul>
  </div>
</template>

<style scoped>
h3 {
  font-family: monospace;
  margin: 16px 0 8px;
  color: #42b883;
}
ul {
  list-style: none;
  padding: 0;
  font-family: monospace;
}
li {
  padding: 4px 12px;
  background: #f3f4f6;
  border-radius: 4px;
  margin-bottom: 4px;
}
span {
  font-size: 24px;
  margin-right: 4px;
}
</style>
