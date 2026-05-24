<script setup>
import { ref } from 'vue'

const checked = ref(false)
const checkedNames = ref([])
</script>

<template>
  <h3>Single (boolean)</h3>
  <input type="checkbox" v-model="checked" />
  <p>checked = {{ checked }}</p>

  <h3>Multiple (array)</h3>
  <input type="checkbox" value="Jack" v-model="checkedNames" /> Jack
  <input type="checkbox" value="John" v-model="checkedNames" /> John
  <input type="checkbox" value="Mike" v-model="checkedNames" /> Mike
  <p>checkedNames = {{ checkedNames }}</p>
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
p {
  font-family: monospace;
  color: #42b883;
}
</style>
