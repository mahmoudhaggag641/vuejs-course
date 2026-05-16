import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

console.log('Vue version:', app.version)

// catch any error globally
app.config.errorHandler = (err, instance, info) => {
  console.error('🚨 Caught:', err.message)
  console.error('   info:', info)
}

app.mount('#app')
