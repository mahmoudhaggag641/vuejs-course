<script setup>
import { ref } from 'vue'

const picked = ref('')
</script>

<template>
  <input type="radio" value="One" v-model="picked" /> One
  <input type="radio" value="Two" v-model="picked" /> Two
  <input type="radio" value="Three" v-model="picked" /> Three

  <p>Picked: {{ picked }}</p>
</template>

<style scoped>
input[type="radio"] {
  margin-right: 4px;
  margin-left: 12px;
}
p {
  font-family: monospace;
  margin-top: 16px;
  color: #42b883;
}
</style>
