<script setup>
import { ref } from 'vue'

const rawHtml = ref('<strong>مرحبا</strong> من <em>v-html</em>!')
</script>

<template>
  <p>مع mustache:</p>
  <p class="code">{{ rawHtml }}</p>

  <p>مع v-html:</p>
  <p v-html="rawHtml"></p>
</template>

<style scoped>
p {
  font-family: monospace;
  font-size: 16px;
  margin: 0 0 12px;
}
.code {
  background: #f3f4f6;
  padding: 8px 12px;
  border-radius: 6px;
}
</style>
