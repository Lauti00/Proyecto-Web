<template>
  <v-container fluid class="fill-height d-flex justify-center align-center bg-grey-lighten-4">
    <v-card 
      elevation="12" 
      max-width="450" 
      width="100%"
      class="pa-8 rounded-xl"
      :loading="authStore.loading"
    >
      <div class="text-center mb-6">
        <v-icon size="64" color="primary">mdi-soccer-field</v-icon>
        <v-card-title class="text-h4 text-center text-primary font-weight-bold mt-2">
          La Goleada
        </v-card-title>
        <v-card-subtitle class="text-center">
          Ingresa tus credenciales para continuar
        </v-card-subtitle>
      </div>

      <v-form ref="form" @submit.prevent="handleLogin" lazy-validation>
        <v-text-field
          v-model="email"
          label="Email o Usuario (test@practico.com)"
          required
          variant="outlined"
          prepend-inner-icon="mdi-account-circle"
          :rules="emailRules"
          aria-label="Campo de correo electrónico o usuario"
          class="mb-3"
        ></v-text-field>

        <v-text-field
          v-model="password"
          label="Contraseña (123456)"
          type="password"
          required
          variant="outlined"
          prepend-inner-icon="mdi-lock"
          :rules="passwordRules"
          aria-label="Campo de contraseña"
        ></v-text-field>

        <v-alert
          v-if="errorMessage"
          type="error"
          icon="mdi-alert-box-outline"
          class="mb-5"
          variant="tonal"
        >
          {{ errorMessage }}
        </v-alert>

        <v-btn
          type="submit"
          color="accent"
          block
          size="large"
          class="mt-4"
          :loading="authStore.loading"
          :disabled="authStore.loading"
        >
          <v-icon left>mdi-login-variant</v-icon> Ingresar
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue' // Ya no necesitamos 'computed' aquí
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore' 

const router = useRouter()
const authStore = useAuthStore()

const form = ref(null)

// ⚡️ Usamos las credenciales correctas de la store
const email = ref('test@practico.com') 
const password = ref('123456') 
const errorMessage = ref('')

// Validaciones
const emailRules = [
  v => !!v || 'El email/usuario es obligatorio.',
  v => (v && v.length > 0) || 'El email/usuario es obligatorio.', // Simplificamos la segunda regla si es solo obligatoriedad
]

const passwordRules = [
  v => !!v || 'La contraseña es obligatoria.',
  v => (v && v.length >= 6) || 'La contraseña debe tener al menos 6 caracteres.',
]


const handleLogin = async () => {
    errorMessage.value = ''
    
    // 1. Validar con Vuetify
    // Debemos llamar a validate() en la referencia del formulario
    const validationResult = await form.value.validate()

    if (!validationResult.valid) {
        return
    }
    
    // 2. Llamada al servicio (mock) y manejo de respuesta
    const result = await authStore.login(email.value, password.value) 
        
    if (result.success) {
        // 3. Redirección al Home si el login es exitoso
        router.push('/')
    } else {
        // 4. Mostrar error si el login falla (usa result.error)
        errorMessage.value = result.error 
    }
}
</script>

<style scoped>
/* Ajustamos la clase para ocupar todo el espacio vertical de la vista */
.fill-height {
  min-height: calc(100vh - 64px); /* Asume que la app-bar es de 64px */
}
</style>