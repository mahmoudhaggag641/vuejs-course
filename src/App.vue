<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, label: 'one',   isCompleted: true  },
  { id: 2, label: 'two',   isCompleted: false },
  { id: 3, label: 'three', isCompleted: false },
])

function toggle(item) {
  item.isCompleted = !item.isCompleted
}
</script>

<template>
  <div
    v-for="item in items"
    :key="item.id"
    v-memo="[item.id, item.isCompleted]"
    class="row"
  >
    <input type="checkbox" :checked="item.isCompleted" @change="toggle(item)" />
    <span>{{ item.label }} — {{ item.isCompleted }}</span>
  </div>
</template>

<style scoped>
.row {
  font-family: monospace;
  font-size: 18px;
  padding: 6px 10px;
  border-radius: 6px;
  margin-bottom: 4px;
  background: #f3f4f6;
}
input {
  margin-right: 8px;
}
</style>
