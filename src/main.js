import { createApp } from 'vue'

const counterApp = createApp({
  data: () => ({ count: 0 }),
  template: `
    <button @click="count++">
      Counter: {{ count }}
    </button>
  `
})
counterApp.mount('#counter-widget')

const clockApp = createApp({
  data: () => ({ time: new Date().toLocaleTimeString() }),
  mounted() {
    setInterval(() => {
      this.time = new Date().toLocaleTimeString()
    }, 1000)
  },
  template: '<p>{{ time }}</p>'
})
clockApp.mount('#clock-widget')
