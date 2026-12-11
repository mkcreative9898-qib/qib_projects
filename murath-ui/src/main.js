import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { bindAuthToken } from './api/client'
import { useAuthStore } from './stores/auth'
import './assets/main.css'

const pinia = createPinia()
bindAuthToken(() => useAuthStore(pinia).token)

createApp(App).use(pinia).use(router).mount('#app')
