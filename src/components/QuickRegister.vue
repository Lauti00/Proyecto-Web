<template>
  <v-card 
    class="pa-6 rounded-xl elevation-6 mx-auto" 
    max-width="400"
    :loading="loading"
  >
    <v-card-title class="text-h5 text-center text-primary font-weight-bold">
      Regístrate Rápido
    </v-card-title>
    
    <v-card-subtitle class="text-center mb-4">
      Ingresa tu nombre para recibir ofertas exclusivas.
    </v-card-subtitle>

    <v-form 
      @submit.prevent="handleRegister" 
      ref="form"
      v-model="isValid"
    >
      <v-text-field
        v-model="clientName"
        label="Tu Nombre Completo"
        prepend-inner-icon="mdi-account"
        variant="outlined"
        color="primary"
        :rules="nameRules"
        required
      ></v-text-field>

      <v-btn
        type="submit"
        color="accent"
        size="large"
        block
        class="mt-3"
        :disabled="!isValid || loading"
      >
        <v-icon left>mdi-send</v-icon>
        Recibir Beneficios
      </v-btn>
    </v-form>
  </v-card>

  <v-snackbar
    v-model="showConfirmation"
    color="success"
    location="top"
    :timeout="4000"
  >
    ¡Bienvenido, **{{ registeredName }}**! Pronto recibirás ofertas exclusivas.
  </v-snackbar>
</template>

<script setup>
import { ref } from 'vue'

const clientName = ref('')
const form = ref(null)
const isValid = ref(false)
const loading = ref(false)
const showConfirmation = ref(false)
const registeredName = ref('')

// Reglas de Validación
const nameRules = [
  v => !!v || 'El nombre es obligatorio.',
  v => (v && v.length >= 3) || 'El nombre debe tener al menos 3 caracteres.',
]

const handleRegister = async () => {
  // Asegurarse de que el formulario es válido antes de proceder
  const { valid } = await form.value.validate()
  if (!valid) return

  loading.value = true
  
  // 1. Simular la llamada al servicio (Guardado)
  console.log(`[Registro Rápido] Nuevo cliente registrado: ${clientName.value}`)
  
  // 2. Simular un breve tiempo de carga
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  loading.value = false
  
  // 3. Mostrar mensaje personalizado de bienvenida (Feedback Visual)
  registeredName.value = clientName.value
  showConfirmation.value = true
  
  // 4. Limpiar el campo
  clientName.value = ''
  form.value.resetValidation()
}
</script>