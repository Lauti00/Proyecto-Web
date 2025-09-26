import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const localStorageKey = 'user_auth_session'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem(localStorageKey)) || null)
  const isLoggedIn = computed(() => !!user.value)
  const loading = ref(false)

  // Función para simular el guardado de la sesión
  const setSession = (userData) => {
    user.value = userData
    localStorage.setItem(localStorageKey, JSON.stringify(userData))
  }

  // Simulación de Login con validación de credenciales
  const login = async (email, password) => {
    loading.value = true
    
    // Simular llamada a API
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    loading.value = false

    // 1. Simular credenciales correctas
    if (email === 'test@practico.com' && password === '123456') {
      const userData = { email, token: 'fake-jwt-token-12345' }
      setSession(userData)
      
      await new Promise(resolve => setTimeout(resolve, 50)); 
      
      return { success: true }
    } else {
      // 2. Manejo de errores de credenciales
      return { success: false, error: 'Credenciales inválidas. Usa test@practico.com / 123456' }
    }
  }

  // Cierre de sesión (logout)
  const logout = () => {
    user.value = null
    localStorage.removeItem(localStorageKey)
  }

  return { user, isLoggedIn, loading, login, logout }
})