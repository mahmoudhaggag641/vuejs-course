<script setup>
import { computed, ref } from 'vue'

const users = ref([
  { id: 1, name: 'Mahmoud', active: true },
  { id: 2, name: 'Sara', active: false },
  { id: 3, name: 'Omar', active: true },
])

const activeUsers = computed(() => users.value.filter((u) => u.active))
</script>

<template>
  <ul>
    <li v-for="user in activeUsers" :key="user.id">
      {{ user.name }}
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
