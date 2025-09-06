import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './styles/style.css'
import App from './App.vue'
import router from './router' // Import the router

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router) // Use the router
app.mount('#app')
