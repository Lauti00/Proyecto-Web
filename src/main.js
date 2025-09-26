// src/main.js

import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import router from './router'
import { createPinia } from 'pinia'
// ⚡️ Importa la store aquí para asegurarte de que se inicialice a tiempo
import { useAuthStore } from './stores/authStore' 

const app = createApp(App)
const pinia = createPinia()

app.use(pinia) 

// Esto asegura que la función loadFromLocalStorage() se ejecute.
const authStore = useAuthStore()

app.use(router)
app.use(vuetify)

app.mount('#app')