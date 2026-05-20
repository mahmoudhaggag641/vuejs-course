<script setup>
import { reactive } from 'vue'

const cardAttrs = reactive({
  id: 'user-card',
  title: 'Mahmoud Haggag',
  class: 'card primary',
  'data-role': 'instructor',
})
</script>

<template>
  <div v-bind="cardAttrs">
    {{ cardAttrs.title }}
  </div>
</template>

<style scoped>
.card {
  padding: 18px 24px;
  border-radius: 12px;
  font-family: monospace;
  font-size: 18px;
  font-weight: 700;
  display: inline-block;
}
.primary {
  background: #42b883;
  color: white;
  box-shadow: 0 8px 24px rgba(66, 184, 131, 0.34);
}
</style>
