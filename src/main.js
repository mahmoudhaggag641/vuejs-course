import { createApp } from 'vue'
// import App from './App.vue'

const app = createApp({
  data: () => ({ count: 0 }),
  template: `
    <button @click="count++">
      Clicked {{ count }} times
    </button>
  `
})

app.mount('#app')

setTimeout(() => app.unmount(), 5000)
