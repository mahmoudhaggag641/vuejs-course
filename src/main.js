import { createApp } from 'vue'
// import App from './App.vue'

let timerId

const app = createApp({
  data: () => ({ time: new Date().toLocaleTimeString() }),
  mounted() {
    timerId = setInterval(() => {
      console.log('[tick]', this.time)
      this.time = new Date().toLocaleTimeString()
    }, 1000)
  },
  template: '<p>{{ time }}</p>'
})

// cleanup before unmount
app.onUnmount(() => {
  clearInterval(timerId)
  console.log('✓ Interval cleaned up')
})

app.mount('#app')
setTimeout(() => app.unmount(), 3000)
