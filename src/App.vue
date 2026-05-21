<script setup>
import { ref } from 'vue'

const active = ref(true)

function toggle() {
  active.value = !active.value
}
</script>

<template>
  <button :class="active ? 'btn-on' : 'btn-off'" @click="toggle">
    {{ active ? 'ON' : 'OFF' }}
  </button>
</template>

<style scoped>
button {
  padding: 12px 28px;
  font-size: 16px;
  font-weight: 700;
  font-family: monospace;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.btn-on {
  background: #42b883;
  color: white;
}
.btn-off {
  background: #cbd5e1;
  color: white;
}
</style>
